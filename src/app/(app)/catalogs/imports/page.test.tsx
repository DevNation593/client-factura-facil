import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { json, problem, stubApi } from "@/test/api";
import { renderWithTenant } from "@/test/render";
import { formatInstant } from "@/lib/dates";

import CargasPage from "./page";

const LOAD = {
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
const page = (items: unknown[], total = items.length, number = 0) => json(200, { items, page: number, size: 20, total });

describe("Cargas", () => {
  it("shows who loaded what, when and with which result", async () => {
    stubApi({ "GET /catalog-imports": () => page([LOAD, { ...LOAD, id: "2", kind: "PRODUCTS", fileName: "p.xlsx", createdBy: null }]) });
    renderWithTenant(<CargasPage />, { role: "AUDITOR" });

    const [header, first, second] = await screen.findAllByRole("row");
    expect(within(header!).getAllByRole("columnheader").map((cell) => cell.textContent)).toEqual([
      "Fecha", "Persona", "Tipo", "Archivo", "Creados", "Actualizados", "Sin cambios",
    ]);
    expect(within(first!).getAllByRole("cell").map((cell) => cell.textContent)).toEqual([
      formatInstant(LOAD.createdAt), "ana@example.test", "Clientes", "clientes.xlsx", "12", "3", "40",
    ]);
    expect(within(second!).getByRole("cell", { name: "Productos" })).toBeInTheDocument();
    expect(within(second!).getByRole("cell", { name: "Sin correo" })).toBeInTheDocument();
  });

  it("shows that it is loading", async () => {
    stubApi({ "GET /catalog-imports": () => new Promise<Response>(() => {}) });
    const { container } = renderWithTenant(<CargasPage />);
    expect(container.querySelector(".skeleton")).toBeInTheDocument();
  });

  it("shows the empty state", async () => {
    stubApi({ "GET /catalog-imports": () => page([]) });
    renderWithTenant(<CargasPage />);
    expect(await screen.findByText("Aún no hay cargas desde Excel.")).toBeInTheDocument();
  });

  it("moves through the pages", async () => {
    const api = stubApi({
      "GET /catalog-imports": (call) => (call.query.get("page") === "1" ? page([{ ...LOAD, fileName: "antiguo.xlsx" }], 21, 1) : page([LOAD], 21)),
    });
    renderWithTenant(<CargasPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Siguiente" }));

    expect(await screen.findByText("antiguo.xlsx")).toBeInTheDocument();
    expect(api.calls.at(-1)?.query.toString()).toBe("page=1&size=20");
  });

  it("shows the API error", async () => {
    stubApi({ "GET /catalog-imports": () => problem(403, "ROLE_FORBIDDEN") });
    renderWithTenant(<CargasPage />);
    expect(await screen.findByRole("alert")).toHaveTextContent("Su rol en esta empresa no permite esta operación.");
  });

  it("asks for a company first", () => {
    stubApi({ "GET /catalog-imports": () => page([]) });
    renderWithTenant(<CargasPage />, { active: false });
    expect(screen.queryByRole("heading", { name: "Cargas" })).not.toBeInTheDocument();
  });
});
