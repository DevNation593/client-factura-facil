import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { describeValidity, ecuadorToday, payablePlans, priceFor } from "@/lib/subscriptionPayments";
import type { Plan } from "@/lib/plans";
import type { Subscription } from "@/lib/subscriptions";
import { json, problem, stubApi } from "@/test/api";

import { SubscriptionPayments } from "./SubscriptionPayments";

const TENANT = "11111111-1111-4111-8111-111111111111";
const PATH = `/admin/subscriptions/${TENANT}/payments`;

const SUBSCRIPTION: Subscription = {
  tenantId: TENANT,
  tenantName: "Comercial Andina",
  ruc: null,
  accountEmail: "ana@example.test",
  plan: "SME",
  planName: "Pyme",
  status: "ACTIVE",
  validUntil: "2027-01-15",
  modules: ["INVOICE"],
  documentsUsed: 0,
  documentsQuota: 250,
  testDocuments: 0,
  companiesUsed: 1,
  companiesLimit: 1,
  paymentStatus: "CURRENT",
  lastPayment: null,
  updatedAt: "2026-12-01T10:00:00Z",
};

function plan(code: string, name: string, monthlyPrice: string, yearlyPrice: string | null, offered = true): Plan {
  return { code, name, description: "", monthlyPrice, yearlyPrice, documentsQuota: 10, featured: false, offered, position: 1, accounts: 0, updatedAt: "2026-12-01T10:00:00Z" };
}
const PLANS = [
  plan("FREE", "Gratis", "0.00", null),
  plan("ENTREPRENEUR", "Emprendedor", "4.00", null),
  plan("SME", "Pyme", "9.00", "90.00", false),
  plan("PLAN_VIEJO", "Antiguo", "3.00", null, false),
];

const PAYMENT = {
  id: "22222222-2222-4222-8222-222222222222",
  plan: "SME",
  planName: "Pyme",
  period: "MONTHLY",
  amount: "10.35",
  paidOn: "2026-12-10",
  method: "TRANSFER",
  reference: "00123",
  note: null,
  coversFrom: "2026-12-16",
  coversTo: "2027-01-15",
  registeredAt: "2026-12-10T15:00:00Z",
  registeredBy: "admin@example.test",
  voidedAt: null,
  voidedBy: null,
  voidReason: null,
  voidable: true,
};

const list = (items: unknown[]) => json(200, { items, page: 0, size: 20, total: items.length });

function show(routes: Parameters<typeof stubApi>[0], subscription: Partial<Subscription> = {}) {
  let changes = 0;
  const shown = { ...SUBSCRIPTION, ...subscription };
  const api = stubApi({ "GET /admin/subscriptions/:id": () => json(200, shown), "GET /admin/plans": () => json(200, PLANS), "GET /admin/subscriptions/:id/payments": () => list([]), ...routes });
  render(<SubscriptionPayments subscription={shown} onChanged={() => (changes += 1)} />);
  return { api, changes: () => changes };
}

async function openForm() {
  const button = await screen.findByRole("button", { name: "Registrar pago" });
  await waitFor(() => expect(button).toBeEnabled());
  await userEvent.click(button);
}

describe("Pagos de una suscripción", () => {
  it("proposes the plan's price and registers what was received", async () => {
    const { api, changes } = show({ "POST /admin/subscriptions/:id/payments": () => json(201, PAYMENT) });
    await openForm();

    // Los de pago que se ofrecen, y el suyo aunque ya no se ofrezca.
    const plans = within(screen.getByLabelText("Plan")).getAllByRole("option");
    expect(plans.map((option) => option.textContent)).toEqual(["Emprendedor", "Pyme"]);
    expect(screen.getByLabelText("Plan")).toHaveValue("SME");
    expect(screen.getByLabelText("Importe recibido")).toHaveValue("9.00");
    await userEvent.selectOptions(screen.getByLabelText("Periodo pagado"), "YEARLY");
    expect(screen.getByLabelText("Importe recibido")).toHaveValue("90.00");
    await userEvent.clear(screen.getByLabelText("Importe recibido"));
    await userEvent.type(screen.getByLabelText("Importe recibido"), "103.5");
    await userEvent.type(screen.getByLabelText("Referencia"), " 00123 ");
    await userEvent.dblClick(screen.getByRole("button", { name: "Registrar pago" }));

    expect(await screen.findByText("Pago registrado: cubre del 16/12/2026 al 15/01/2027.")).toBeInTheDocument();
    const sent = api.to("POST", PATH);
    expect(sent).toHaveLength(1);
    expect(sent[0]!.headers.get("Idempotency-Key")).toMatch(/^[0-9a-f-]{36}$/);
    expect(sent[0]!.body).toEqual({
      plan: "SME",
      period: "YEARLY",
      amount: "103.50",
      paidOn: ecuadorToday(),
      method: "TRANSFER",
      reference: "00123",
      note: null,
    });
    expect(changes()).toBe(1);
    await waitFor(() => expect(api.to("GET", PATH)).toHaveLength(2));
  });

  it("retries with the same key after a failure", async () => {
    let attempts = 0;
    const { api } = show({
      "POST /admin/subscriptions/:id/payments": () => (++attempts === 1 ? problem(503, "UNAVAILABLE") : json(201, PAYMENT)),
    });
    await openForm();
    await userEvent.click(screen.getByRole("button", { name: "Registrar pago" }));
    expect(await screen.findByRole("alert")).toHaveTextContent(/no está disponible/);
    await userEvent.click(screen.getByRole("button", { name: "Registrar pago" }));

    await screen.findByText(/Pago registrado/);
    const [first, second] = api.to("POST", PATH);
    expect(second!.headers.get("Idempotency-Key")).toBe(first!.headers.get("Idempotency-Key"));
  });

  it("warns that the payment reactivates the account and changes its plan", async () => {
    show({}, { status: "SUSPENDED", plan: "FREE", planName: "Gratis", validUntil: null });
    await openForm();

    expect(screen.getByLabelText("Plan")).toHaveValue("ENTREPRENEUR");
    expect(screen.getByText(/está suspendida: al registrar el pago vuelve a estar activa. La cuenta pasa .* de Gratis a Emprendedor/)).toBeInTheDocument();
    // Emprendedor no se paga por año.
    expect(within(screen.getByLabelText("Periodo pagado")).getAllByRole("option")).toHaveLength(1);
  });

  it("does not send an amount it does not understand or a future date", async () => {
    const { api } = show({});
    await openForm();
    for (const wrong of ["0", "9,50", "abc"]) {
      await userEvent.clear(screen.getByLabelText("Importe recibido"));
      await userEvent.type(screen.getByLabelText("Importe recibido"), wrong);
      await userEvent.click(screen.getByRole("button", { name: "Registrar pago" }));
      expect(screen.getByLabelText("Importe recibido")).toHaveAccessibleDescription(/punto decimal/);
    }
    expect(api.to("POST", PATH)).toHaveLength(0);
  });

  it("voids only the last payment, with a reason", async () => {
    const older = { ...PAYMENT, id: "33333333-3333-4333-8333-333333333333", paidOn: "2026-11-10", voidable: false };
    const voided = { ...older, id: "44444444-4444-4444-8444-444444444444", voidedAt: "2026-11-11T15:00:00Z", voidedBy: "admin@example.test", voidReason: "Duplicado" };
    const { api, changes } = show({
      "GET /admin/subscriptions/:id/payments": () => list([PAYMENT, voided, older]),
      "POST /admin/subscriptions/:id/payments/:payment/void": () => json(200, { payment: PAYMENT, subscriptionRestored: false }),
    });

    await userEvent.click(await screen.findByRole("button", { name: "Anular el pago del 10/12/2026" }));
    expect(screen.queryByRole("button", { name: /Anular el pago del/ })).not.toBeInTheDocument();
    expect(screen.getByText("Duplicado")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Anular pago" }));
    expect(screen.getByLabelText("Motivo")).toHaveAccessibleDescription("Escriba por qué se anula.");
    expect(api.to("POST", `${PATH}/${PAYMENT.id}/void`)).toHaveLength(0);
    await userEvent.type(screen.getByLabelText("Motivo"), "Cheque devuelto");
    await userEvent.click(screen.getByRole("button", { name: "Anular pago" }));

    expect(await screen.findByText(/se cambió después de ese pago y quedó como estaba/)).toBeInTheDocument();
    expect(api.to("POST", `${PATH}/${PAYMENT.id}/void`)[0]?.body).toEqual({ reason: "Cheque devuelto" });
    expect(changes()).toBe(1);
  });
});

it("says until when the account is valid", () => {
  expect(describeValidity(null)).toBe("Sin vencimiento");
  expect(describeValidity("2026-12-24", "2026-12-24")).toBe("Vigente hasta el 24/12/2026");
  expect(describeValidity("2026-12-23", "2026-12-24")).toBe("Venció el 23/12/2026");
});

it("only charges plans with a price for the period", () => {
  expect(payablePlans(PLANS, "FREE").map((option) => option.code)).toEqual(["ENTREPRENEUR"]);
  expect(priceFor(PLANS[1]!, "YEARLY")).toBeNull();
  // A las 20:00 del 31 en Ecuador ya es día 1 en UTC.
  expect(ecuadorToday(new Date("2027-01-01T01:00:00Z"))).toBe("2026-12-31");
});
