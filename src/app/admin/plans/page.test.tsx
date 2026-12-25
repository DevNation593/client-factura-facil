import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { json, problem, stubApi } from "@/test/api";

import PlanesPage from "./page";

const base = { description: "", featured: false, offered: true, updatedAt: "2026-12-24T10:00:00Z" };
const FREE = { ...base, code: "FREE", name: "Gratis", monthlyPrice: "0.00", yearlyPrice: null, documentsQuota: 15, position: 1, accounts: 7 };
const SME = { ...base, code: "SME", name: "Pyme", monthlyPrice: "9.00", yearlyPrice: "90.00", documentsQuota: 250, position: 3, accounts: 2, featured: true };
const OLD = { ...base, code: "PLAN_A", name: "Antiguo", monthlyPrice: "12.50", yearlyPrice: null, documentsQuota: null, position: 4, accounts: 0, offered: false };

const cells = (name: string) =>
  within(screen.getByText(name).closest("tr")!)
    .getAllByRole("cell")
    .slice(1, 6)
    .map((cell) => cell.textContent);

describe("Planes", () => {
  it("lists every plan, also the ones no longer offered", async () => {
    stubApi({ "GET /admin/plans": () => json(200, [FREE, SME, OLD]) });
    render(<PlanesPage />);

    await screen.findByText("Pyme");
    expect(cells("Gratis")).toEqual(["$0", "—", "15", "7", "Se ofrece"]);
    expect(cells("Pyme")).toEqual(["$9", "$90", "250", "2", "Se ofrece"]);
    expect(cells("Antiguo")).toEqual(["$12.50", "—", "Sin límite", "0", "No se ofrece"]);
  });

  it("creates a plan after the existing ones", async () => {
    const plans: unknown[] = [FREE, SME];
    const api = stubApi({
      "GET /admin/plans": () => json(200, plans),
      "POST /admin/plans": (call) => {
        const created = { ...base, ...(call.body as object), code: "PLAN_B", accounts: 0 };
        plans.push(created);
        return json(201, created);
      },
    });
    render(<PlanesPage />);
    await screen.findByText("Pyme");

    await userEvent.click(screen.getByRole("button", { name: "Nuevo plan" }));
    const dialog = screen.getByRole("dialog", { name: "Nuevo plan" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Crear plan" }));
    // Nada se envía con los datos a medias, ni un cupo vacío pasa por «sin límite».
    expect(within(dialog).getByText("Escriba el nombre del plan.")).toBeInTheDocument();
    expect(within(dialog).getByText(/Escriba cuántos comprobantes/)).toBeInTheDocument();
    expect(api.to("POST", "/admin/plans")).toHaveLength(0);

    await userEvent.type(within(dialog).getByLabelText("Nombre"), "Comercio");
    await userEvent.type(within(dialog).getByLabelText("Precio al mes"), "6.5");
    await userEvent.type(within(dialog).getByLabelText("Comprobantes al mes"), "120");
    await userEvent.click(within(dialog).getByRole("button", { name: "Crear plan" }));

    expect(await screen.findByText("Plan creado: Comercio.")).toBeInTheDocument();
    expect(await screen.findByText("Comercio")).toBeInTheDocument();
    expect(api.to("POST", "/admin/plans")[0]?.body).toEqual({
      name: "Comercio",
      description: "",
      monthlyPrice: "6.50",
      yearlyPrice: null,
      documentsQuota: 120,
      offered: true,
      featured: false,
      position: 4,
    });
  });

  it("says how many accounts a new quota reaches and that they keep a withdrawn plan", async () => {
    const api = stubApi({
      "GET /admin/plans": () => json(200, [FREE, SME]),
      "PUT /admin/plans/:code": (call) => json(200, { ...SME, ...(call.body as object) }),
    });
    render(<PlanesPage />);

    await userEvent.click(await screen.findByRole("button", { name: "Editar el plan Pyme" }));
    const dialog = screen.getByRole("dialog", { name: "Editar plan" });
    expect(within(dialog).queryByText(/El cupo nuevo vale/)).not.toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Sin límite de comprobantes" }));
    expect(within(dialog).getByText(/El cupo nuevo vale al guardar para 2 cuentas/)).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Se ofrece" }));
    expect(within(dialog).getByText(/Quien ya lo tiene lo conserva/)).toBeInTheDocument();
    await userEvent.click(within(dialog).getByRole("button", { name: "Guardar cambios" }));

    expect(await screen.findByText("Plan actualizado: Pyme.")).toBeInTheDocument();
    expect(api.to("PUT", "/admin/plans/SME")[0]?.body).toMatchObject({ documentsQuota: null, offered: false, yearlyPrice: "90.00", position: 3 });
  });

  it("does not let the free plan have a price or stop being offered", async () => {
    stubApi({ "GET /admin/plans": () => json(200, [FREE]) });
    render(<PlanesPage />);

    await userEvent.click(await screen.findByRole("button", { name: "Editar el plan Gratis" }));
    const dialog = screen.getByRole("dialog", { name: "Editar plan" });
    expect(within(dialog).getByLabelText("Precio al mes")).toBeDisabled();
    expect(within(dialog).getByLabelText("Precio al año")).toBeDisabled();
    expect(within(dialog).getByRole("checkbox", { name: "Se ofrece" })).toBeDisabled();
  });

  it("points at the name when another plan has it", async () => {
    stubApi({
      "GET /admin/plans": () => json(200, [SME]),
      "PUT /admin/plans/:code": () => problem(409, "PLAN_NAME_TAKEN", "Ya hay un plan con ese nombre"),
    });
    render(<PlanesPage />);

    await userEvent.click(await screen.findByRole("button", { name: "Editar el plan Pyme" }));
    const dialog = screen.getByRole("dialog", { name: "Editar plan" });
    await userEvent.click(within(dialog).getByRole("button", { name: "Guardar cambios" }));
    expect(await within(dialog).findByText("Ya hay un plan con ese nombre.")).toBeInTheDocument();
    expect(within(dialog).getByLabelText("Nombre")).toHaveAccessibleDescription("Ya hay un plan con ese nombre.");
  });
});
