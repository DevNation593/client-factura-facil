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
  paymentStatus: "DUE_SOON",
  lastPayment: { paidOn: "2026-12-01", amount: "10.35" },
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
    expect(within(row).getByText("Vigente hasta el 30/06/2027")).toBeInTheDocument();
    expect(within(row).getByText("Por vencer")).toBeInTheDocument();
    expect(within(row).getByText("Pagó $10.35 el 01/12/2026")).toBeInTheDocument();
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
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Pago" }), "OVERDUE");
    await userEvent.type(screen.getByLabelText("Buscar empresa"), "1790");

    await waitFor(() => expect(api.to("GET", "/admin/subscriptions").at(-1)?.query.get("q")).toBe("1790"));
    expect(api.to("GET", "/admin/subscriptions").at(-1)?.query.get("status")).toBe("TRIAL");
    expect(api.to("GET", "/admin/subscriptions").at(-1)?.query.get("payment")).toBe("OVERDUE");
  });

  it("opens a company's payments and refreshes its row after voiding one", async () => {
    const payment = {
      id: "22222222-2222-4222-8222-222222222222", plan: "SME", planName: "Pyme", period: "MONTHLY", amount: "10.35", paidOn: "2026-12-01",
      method: "CASH", reference: null, note: null, coversFrom: "2027-06-01", coversTo: "2027-06-30", registeredAt: "2026-12-01T10:00:00Z",
      registeredBy: "admin@example.test", voidedAt: null, voidedBy: null, voidReason: null, voidable: true,
    };
    let stored: object = ANDINA;
    stubApi({
      "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }),
      "GET /admin/subscriptions": () => page([stored]),
      "GET /admin/plans": () => json(200, []),
      "GET /admin/subscriptions/:id": () => json(200, stored),
      "GET /admin/subscriptions/:id/payments": () => page([payment]),
      "POST /admin/subscriptions/:id/payments/:payment/void": () => {
        stored = { ...ANDINA, validUntil: "2027-05-31", paymentStatus: "OVERDUE", lastPayment: null };
        return json(200, { payment, subscriptionRestored: true });
      },
    });
    renderPanel();

    await userEvent.click(await screen.findByRole("button", { name: "Pagos de Comercial Andina" }));
    const dialog = screen.getByRole("dialog", { name: "Pagos" });
    await userEvent.click(await within(dialog).findByRole("button", { name: "Anular el pago del 01/12/2026" }));
    await userEvent.type(within(dialog).getByLabelText("Motivo"), "Duplicado");
    await userEvent.click(within(dialog).getByRole("button", { name: "Anular pago" }));

    // La ventana sigue abierta, ya con la vigencia nueva.
    expect(await within(dialog).findByText(/Vigente hasta el 31\/05\/2027/)).toBeInTheDocument();
    expect(within(dialog).getByText(/volvió al plan y la vigencia/)).toBeInTheDocument();
  });

  it("keeps the payments window up to date when the company leaves the filtered list", async () => {
    let stored = { ...ANDINA, plan: "FREE", planName: "Gratis", validUntil: "2026-12-01", paymentStatus: "OVERDUE" };
    const plan = (code: string, name: string, monthlyPrice: string) => ({ code, name, monthlyPrice, yearlyPrice: null, offered: true });
    stubApi({
      "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }),
      "GET /admin/subscriptions": (call) => page(["", stored.paymentStatus].includes(call.query.get("payment") ?? "") ? [stored] : []),
      "GET /admin/subscriptions/:id": () => json(200, stored),
      "GET /admin/plans": () => json(200, [plan("ENTREPRENEUR", "Emprendedor", "4.00"), plan("SME", "Pyme", "9.00")]),
      "GET /admin/subscriptions/:id/payments": () => page([]),
      "POST /admin/subscriptions/:id/payments": () => {
        stored = { ...stored, plan: "SME", planName: "Pyme", validUntil: "2027-01-23", paymentStatus: "CURRENT" };
        return json(201, { coversFrom: "2026-12-24", coversTo: "2027-01-23" });
      },
    });
    renderPanel();
    await screen.findByText("Comercial Andina");
    await userEvent.selectOptions(screen.getByRole("combobox", { name: "Pago" }), "OVERDUE");
    await userEvent.click(screen.getByRole("button", { name: "Pagos de Comercial Andina" }));
    const dialog = screen.getByRole("dialog", { name: "Pagos" });
    const register = async () => {
      const button = await within(dialog).findByRole("button", { name: "Registrar pago" });
      await waitFor(() => expect(button).toBeEnabled());
      await userEvent.click(button);
    };
    await register();
    await userEvent.selectOptions(within(dialog).getByLabelText("Plan"), "SME");
    await userEvent.click(within(dialog).getByRole("button", { name: "Registrar pago" }));

    // Ya no está vencida: sale de la lista, pero la ventana enseña cómo quedó.
    expect(await screen.findByText("Ninguna empresa coincide con la búsqueda.")).toBeInTheDocument();
    expect(await within(dialog).findByText(/Pyme · Vigente hasta el 23\/01\/2027/)).toBeInTheDocument();
    // Y otro pago parte del plan que tiene ahora, no del que tenía al abrirla.
    await register();
    expect(within(dialog).getByLabelText("Plan")).toHaveValue("SME");
  });

  it("shows nothing of the panel to an account that does not administer the platform", async () => {
    const api = stubApi({ "GET /auth/me": () => json(200, ME) });
    renderPanel();

    expect(await screen.findByText(/Su cuenta no administra la plataforma/)).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Suscripciones" })).not.toBeInTheDocument();
    expect(api.to("GET", "/admin/subscriptions")).toHaveLength(0);
  });
});
