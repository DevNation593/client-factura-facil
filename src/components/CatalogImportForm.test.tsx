import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { json, problem, stubApi } from "@/test/api";
import { renderWithTenant } from "@/test/render";

import { CatalogImportForm, importSummary } from "./CatalogImportForm";

const PREVIEW = { rowCount: 55, created: 12, updated: 3, unchanged: 40, errorCount: 0, errors: [], review: "a".repeat(64) };
const RESULT = {
  id: "00000000-0000-4000-8000-000000000001",
  kind: "CUSTOMERS",
  fileName: "clientes.xlsx",
  createdBy: "ana@example.test",
  createdAt: "2026-12-25T15:00:00Z",
  rowCount: 55,
  created: 12,
  updated: 3,
  unchanged: 40,
};
const REVIEW_PATH = "/catalog-imports/customers/preview";
const LOAD_PATH = "/catalog-imports/customers";

const file = (name = "clientes.xlsx", content = "hola") => new File([content], name);

function open(routes: Parameters<typeof stubApi>[0] = {}, kind: "customers" | "products" = "customers") {
  const api = stubApi({ [`POST ${REVIEW_PATH}`]: () => json(200, PREVIEW), [`POST ${LOAD_PATH}`]: () => json(201, RESULT), ...routes });
  const onImported = vi.fn();
  renderWithTenant(<CatalogImportForm kind={kind} onImported={onImported} onFailedAfterClose={() => {}} onCancel={() => {}} />);
  return { api, onImported };
}
const choose = (chosen: File) => userEvent.upload(screen.getByLabelText("Archivo de Excel (.xlsx)"), chosen, { applyAccept: false });
const press = (name: string) => userEvent.click(screen.getByRole("button", { name }));
async function review(chosen = file()) {
  await choose(chosen);
  await press("Revisar");
}

describe("Carga desde Excel", () => {
  it.each(["customers", "products"] as const)("offers the template of %s", (kind) => {
    open({}, kind);
    const link = screen.getByRole("link", { name: "Descargar plantilla" });
    expect(link).toHaveAttribute("href", `/api/backend/catalog-imports/templates/${kind}`);
    expect(link).toHaveAttribute("download");
  });

  it("reviews first and confirms exactly what was reviewed", async () => {
    const { api, onImported } = open();
    await review();

    expect(await screen.findByText("55 filas: 12 nuevas, 3 se actualizarán y 40 sin cambios.")).toBeInTheDocument();
    expect(screen.getByText("Se modificarán 3 clientes que ya existen.")).toBeInTheDocument();
    expect(api.to("POST", REVIEW_PATH)[0]?.body).toEqual({ fileName: "clientes.xlsx", content: btoa("hola") });
    expect(api.to("POST", LOAD_PATH)).toHaveLength(0);

    await press("Confirmar carga");
    await waitFor(() => expect(onImported).toHaveBeenCalledExactlyOnceWith(RESULT));
    expect(api.to("POST", LOAD_PATH)[0]?.body).toEqual({ fileName: "clientes.xlsx", content: btoa("hola"), review: PREVIEW.review });
  });

  it("lists the errors by row and does not let confirm", async () => {
    const errors = [{ row: 7, column: "Identificación", message: "Es obligatoria" }];
    open({ [`POST ${REVIEW_PATH}`]: () => json(200, { ...PREVIEW, created: 0, updated: 0, unchanged: 0, errorCount: 1, errors, review: null }) });
    await review();

    const row = (await screen.findAllByRole("row"))[1]!;
    expect(within(row).getAllByRole("cell").map((cell) => cell.textContent)).toEqual(["7", "Identificación", "Es obligatoria"]);
    expect(screen.getByRole("alert")).toHaveTextContent("Hay 1 error. No se guardó nada: corríjalo en el Excel y vuelva a elegir el archivo.");
    expect(screen.queryByRole("button", { name: "Confirmar carga" })).not.toBeInTheDocument();
  });

  it("says how many errors there are when not all are listed", async () => {
    const errors = Array.from({ length: 100 }, (_, index) => ({ row: index + 2, column: "Nombre", message: "Es obligatoria" }));
    open({ [`POST ${REVIEW_PATH}`]: () => json(200, { ...PREVIEW, errorCount: 340, errors, review: null }) });
    await review();

    expect(await screen.findByText("Se muestran los primeros 100 de 340 errores.")).toBeInTheDocument();
  });

  it("says when there is nothing to change", async () => {
    open({ [`POST ${REVIEW_PATH}`]: () => json(200, { ...PREVIEW, created: 0, updated: 0, unchanged: 55 }) });
    await review();

    expect(await screen.findByText("Todo lo del archivo ya está registrado igual.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Confirmar carga" })).not.toBeInTheDocument();
  });

  it("forgets the review when another file is chosen", async () => {
    open();
    await review();
    await screen.findByRole("button", { name: "Confirmar carga" });
    await choose(file("otro.xlsx"));

    expect(screen.queryByRole("button", { name: "Confirmar carga" })).not.toBeInTheDocument();
    expect(screen.queryByText(/55 filas/)).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Revisar" })).toBeEnabled();
  });

  it("asks to review again when the data changed meanwhile", async () => {
    const detail = "Los datos cambiaron desde la revisión. Revise el archivo de nuevo";
    const { api, onImported } = open({ [`POST ${LOAD_PATH}`]: () => problem(409, "CATALOG_IMPORT_STALE", detail) });
    await review();
    await userEvent.click(await screen.findByRole("button", { name: "Confirmar carga" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(detail);
    expect(onImported).not.toHaveBeenCalled();
    await press("Revisar");
    expect(await screen.findByRole("button", { name: "Confirmar carga" })).toBeInTheDocument();
    expect(api.to("POST", REVIEW_PATH)).toHaveLength(2);
  });

  it("sends a single confirmation on a double click", async () => {
    const { api, onImported } = open();
    await review();
    await userEvent.dblClick(await screen.findByRole("button", { name: "Confirmar carga" }));

    await waitFor(() => expect(onImported).toHaveBeenCalledOnce());
    expect(api.to("POST", LOAD_PATH)).toHaveLength(1);
  });

  it("does not confirm with the second click of a double click on review", async () => {
    const { api } = open();
    await choose(file());
    await userEvent.dblClick(screen.getByRole("button", { name: "Revisar" }));

    await screen.findByRole("button", { name: "Confirmar carga" });
    expect(api.to("POST", LOAD_PATH)).toHaveLength(0);
  });

  it("refuses other extensions, big files and no file without calling the API", async () => {
    const { api } = open();
    const input = screen.getByLabelText("Archivo de Excel (.xlsx)");
    await press("Revisar");
    expect(input).toHaveAccessibleDescription(/Elija un archivo de Excel \(\.xlsx\)\./);
    await review(file("clientes.csv"));
    expect(input).toHaveAccessibleDescription(/Elija un archivo de Excel \(\.xlsx\)\./);
    await review(file("clientes.xlsx", "x".repeat(716_801)));
    expect(input).toHaveAccessibleDescription(/El archivo pasa de 700 KB: divídalo en varios\./);
    expect(api.calls).toHaveLength(0);
  });

  it("asks to choose the file again when it changed on disk", async () => {
    const { api } = open();
    const changed = file();
    // El navegador no deja leer un archivo que se guardó de nuevo después de elegirlo.
    changed.arrayBuffer = () => Promise.reject(new DOMException("changed", "NotReadableError"));
    await review(changed);

    expect(await screen.findByText("El archivo cambió desde que lo eligió. Elíjalo de nuevo.")).toBeInTheDocument();
    expect(api.calls).toHaveLength(0);
  });

  it("refuses an empty file", async () => {
    const { api } = open();
    await review(file("clientes.xlsx", ""));
    expect(await screen.findByText("El archivo está vacío. Elija otro.")).toBeInTheDocument();
    expect(api.calls).toHaveLength(0);
  });

  it.each([
    ["the connection drops", () => Promise.reject(new TypeError("network"))],
    ["the API takes too long", () => problem(504, "API_TIMEOUT")],
  ])("warns that the load may have been saved when %s", async (_name, answer) => {
    open({ [`POST ${LOAD_PATH}`]: answer });
    await review();
    await userEvent.click(await screen.findByRole("button", { name: "Confirmar carga" }));

    expect(await screen.findByText(/Es posible que la carga se haya guardado/)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Revisar" })).toBeEnabled();
  });

  it("shows what the API says about an unreadable file", async () => {
    const detail = "El archivo no tiene la hoja «Clientes»: use la plantilla de clientes";
    open({ [`POST ${REVIEW_PATH}`]: () => problem(422, "CATALOG_IMPORT_FILE_INVALID", detail) });
    await review();
    expect(await screen.findByRole("alert")).toHaveTextContent(detail);
  });

  it("summarises the result", () => {
    expect(importSummary({ created: 12, updated: 3, unchanged: 40 })).toBe("12 creados, 3 actualizados y 40 sin cambios");
    expect(importSummary({ created: 1, updated: 1, unchanged: 0 })).toBe("1 creado, 1 actualizado y 0 sin cambios");
  });
});
