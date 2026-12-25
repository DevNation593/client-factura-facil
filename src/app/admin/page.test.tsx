import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { AdminShell } from "@/components/AdminShell";
import { json, stubApi } from "@/test/api";
import { route } from "@/test/navigation";

import SuscripcionesPage from "./page";

const ME = { id: "77777777-7777-4777-8777-777777777777", email: "admin@example.test", emailVerified: true };

const ANDINA = {
  tenantId: "11111111-1111-4111-8111-111111111111",
  tenantName: "Comercial Andina",
  ruc: "1790012345001",
  accountEmail: "ana@example.test",
  plan: "SME",
  planName: "Pyme",
  status: "ACTIVE",
  validUntil: "2027-06-30",
  modules: ["CREDIT_NOTE", "INVOICE"],
  documentsUsed: 120,
  documentsQuota: 250,
  testDocuments: 12,
  companiesUsed: 2,
  companiesLimit: 1,
  updatedAt: "2026-12-01T10:00:00Z",
};

function page(items: unknown[], total = items.length) {
  return json(200, { items, page: 0, size: 20, total });
}

function renderPanel() {
  route.pathname = "/admin";
  return render(
    <AdminShell userName="Ana Admin">
      <SuscripcionesPage />
    </AdminShell>,
  );
}

describe("Panel de administración", () => {
  it("lists each company's plan, state and modules", async () => {
    stubApi({ "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }), "GET /admin/subscriptions": () => page([ANDINA]) });
    renderPanel();

    const row = (await screen.findByText("Comercial Andina")).closest("tr")!;
    expect(within(row).getByText("Pyme")).toBeInTheDocument();
    expect(within(row).getByText("Activa")).toBeInTheDocument();
    expect(within(row).getByText("30/06/2027")).toBeInTheDocument();
    expect(within(row).getByText("120 de 250")).toBeInTheDocument();
    // Las de pruebas se ven aparte: no cuentan para el cupo.
    expect(within(row).getByText("12 de pruebas, no cuentan")).toBeInTheDocument();
    // Una cuenta de cuando el plan admitía varias empresas.
    expect(within(row).getByText("ana@example.test · 2 empresas")).toBeInTheDocument();
    // En el orden de la lista de submódulos, no en el que llegan.
    expect(within(row).getAllByText(/Facturación|Notas de crédito/).map((pill) => pill.textContent)).toEqual(["Facturación", "Notas de crédito"]);
  });

  it("shows the Empresa plan without a monthly limit", async () => {
    stubApi({
      "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }),
      "GET /admin/subscriptions": () => page([{ ...ANDINA, plan: "ENTERPRISE", planName: "Empresa", documentsQuota: null, testDocuments: 0, companiesUsed: 1 }]),
    });
    renderPanel();

    const row = (await screen.findByText("Comercial Andina")).closest("tr")!;
    expect(within(row).getByText("120 · sin límite")).toBeInTheDocument();
    expect(within(row).getByText("ana@example.test")).toBeInTheDocument();
    expect(within(row).queryByText(/de pruebas/)).not.toBeInTheDocument();
  });

  it("assigns the modules a company uses", async () => {
    let stored = ANDINA;
    const api = stubApi({
      "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }),
      "GET /admin/subscriptions": () => page([stored]),
      "PUT /admin/subscriptions/:id": (call) => {
        stored = { ...stored, ...(call.body as Partial<typeof ANDINA>) };
        return json(200, stored);
      },
      "GET /admin/plans": () =>
        json(200, [
          { code: "FREE", name: "Gratis", offered: true },
          { code: "SME", name: "Pyme", offered: false },
          { code: "PLAN_VIEJO", name: "Antiguo", offered: false },
        ]),
    });
    renderPanel();

    await userEvent.click(await screen.findByRole("button", { name: "Editar la suscripción de Comercial Andina" }));
    const dialog = screen.getByRole("dialog", { name: "Editar suscripción" });
    // El plan es de la cuenta: el formulario avisa que también cambia en su otra empresa.
    expect(within(dialog).getByText(/cuenta ana@example.test y cambian también en su otra empresa/)).toBeInTheDocument();
    expect(within(dialog).getByRole("checkbox", { name: "Facturación" })).toBeChecked();
    expect(within(dialog).getByRole("checkbox", { name: "Retenciones" })).not.toBeChecked();
    // Los que se ofrecen, más el que ya tiene aunque ya no se ofrezca.
    await within(dialog).findByRole("option", { name: "Gratis" });
    const plans = within(within(dialog).getByLabelText("Plan")).getAllByRole("option");
    expect(plans.map((option) => option.textContent)).toEqual(["Gratis", "Pyme"]);
    expect(within(dialog).getByLabelText("Plan")).toHaveValue("SME");
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Retenciones" }));
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Guías de remisión" }));
    await userEvent.click(within(dialog).getByRole("checkbox", { name: "Notas de crédito" }));
    await userEvent.selectOptions(within(dialog).getByLabelText("Estado"), "SUSPENDED");
    expect(within(dialog).getByLabelText("Estado")).toHaveAccessibleDescription(/ninguna empresa de la cuenta puede emitir/);
    await userEvent.clear(within(dialog).getByLabelText("Vigente hasta"));
    await userEvent.click(within(dialog).getByRole("button", { name: "Guardar cambios" }));

    expect(await screen.findByText("Suscripción actualizada: Comercial Andina.")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(api.to("PUT", `/admin/subscriptions/${ANDINA.tenantId}`)[0]?.body).toEqual({
      plan: "SME",
      status: "SUSPENDED",
      validUntil: null,
      modules: ["INVOICE", "DELIVERY_GUIDE", "WITHHOLDING"],
    });
    await waitFor(() => expect(within(screen.getByText("Comercial Andina").closest("tr")!).getByText("Suspendida")).toBeInTheDocument());
  });

  it("filters by state and searches", async () => {
    const api = stubApi({ "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }), "GET /admin/subscriptions": () => page([ANDINA]) });
    renderPanel();
    await screen.findByText("Comercial Andina");

    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Estado" }), "TRIAL");
    await userEvent.type(screen.getByLabelText("Buscar empresa"), "1790");

    await waitFor(() => expect(api.to("GET", "/admin/subscriptions").at(-1)?.query.get("q")).toBe("1790"));
    expect(api.to("GET", "/admin/subscriptions").at(-1)?.query.get("status")).toBe("TRIAL");
  });

  it("shows nothing of the panel to an account that does not administer the platform", async () => {
    const api = stubApi({ "GET /auth/me": () => json(200, ME) });
    renderPanel();

    expect(await screen.findByText(/Su cuenta no administra la plataforma/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Suscripciones" })).not.toBeInTheDocument();
    expect(api.to("GET", "/admin/subscriptions")).toHaveLength(0);
  });
});
