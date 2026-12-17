import { act, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { json, stubApi } from "@/test/api";
import { route } from "@/test/navigation";
import { renderWithTenant, subscription } from "@/test/render";

import { DocumentList } from "./DocumentList";

function summary(index: number, state: string) {
  return {
    id: `00000000-0000-4000-8000-${String(index).padStart(12, "0")}`,
    documentType: "01",
    state,
    number: `001-001-${String(index).padStart(9, "0")}`,
    issueDate: "2026-10-07",
    customerName: `Cliente ${index}`,
    total: "23.00",
  };
}

function page(items: unknown[], total = items.length) {
  return json(200, { items, page: 0, size: 20, total });
}

afterEach(() => {
  vi.useRealTimers();
});

describe("Listado de un tipo de comprobante", () => {
  it("shows each state in words, not only with colour", async () => {
    stubApi({ "GET /documents": () => page([summary(1, "AUTHORIZED"), summary(2, "RETURNED"), summary(3, "SIGNATURE_FAILED")]) });
    renderWithTenant(<DocumentList type="01" />);

    expect(await screen.findByText("Autorizada")).toBeInTheDocument();
    expect(screen.getByText("Devuelta por el SRI")).toBeInTheDocument();
    expect(screen.getByText("Sin firmar")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "001-001-000000001" })).toHaveAttribute("href", "/documents/00000000-0000-4000-8000-000000000001");
    expect(screen.getByText("07/10/2026", { selector: "tr:nth-child(1) td" })).toBeInTheDocument();
  });

  it("keeps refreshing while something is in progress, and stops afterwards", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    let state = "RECEIVED";
    const api = stubApi({ "GET /documents": () => page([summary(1, state)]) });
    renderWithTenant(<DocumentList type="01" />);
    expect(await screen.findByText("Recibida por el SRI")).toBeInTheDocument();
    expect(api.to("GET", "/documents")).toHaveLength(1);

    state = "AUTHORIZED";
    await act(() => vi.advanceTimersByTimeAsync(5000));

    expect(await screen.findByText("Autorizada")).toBeInTheDocument();
    expect(api.to("GET", "/documents")).toHaveLength(2);

    // Todo en estado final: ya no se consulta más.
    await act(() => vi.advanceTimersByTimeAsync(30_000));
    expect(api.to("GET", "/documents")).toHaveLength(2);
  });

  it("does not poll when nothing is in progress", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const api = stubApi({ "GET /documents": () => page([summary(1, "AUTHORIZED"), summary(2, "NOT_AUTHORIZED")]) });
    renderWithTenant(<DocumentList type="01" />);
    await screen.findByText("Autorizada");

    await act(() => vi.advanceTimersByTimeAsync(30_000));

    expect(api.to("GET", "/documents")).toHaveLength(1);
  });

  it("asks only for its own type, on every page", async () => {
    const api = stubApi({ "GET /documents": () => page([{ ...summary(1, "AUTHORIZED"), documentType: "04" }], 45) });
    renderWithTenant(<DocumentList type="04" />);
    await screen.findByText("Autorizada");
    expect(api.to("GET", "/documents")[0]?.query.get("documentType")).toBe("04");

    await userEvent.click(screen.getByRole("button", { name: "Siguiente" }));

    await waitFor(() => expect(api.to("GET", "/documents").at(-1)?.query.get("page")).toBe("1"));
    expect(api.to("GET", "/documents").every((call) => call.query.get("documentType") === "04")).toBe(true);
  });

  it("invites to issue the first invoice, but not an auditor", async () => {
    stubApi({ "GET /documents": () => page([]) });
    route.pathname = "/documents/invoices";
    const { unmount } = renderWithTenant(<DocumentList type="01" />);
    const tabs = screen.getByRole("navigation", { name: "Facturas" });
    expect(within(tabs).getAllByRole("link").map((link) => [link.textContent, link.getAttribute("href")])).toEqual([
      ["Emitidas", "/documents/invoices"],
      ["Borradores", "/documents/invoices/drafts"],
    ]);
    expect(within(tabs).getByRole("link", { name: "Emitidas" })).toHaveAttribute("aria-current", "page");
    expect(await screen.findByRole("heading", { name: "Facturas" })).toBeInTheDocument();
    expect(await screen.findByText("Aún no se ha emitido ninguna factura.")).toBeInTheDocument();
    // Sin pestaña propia: arriba y en la lista vacía, el botón que abre la ventana de la factura.
    expect(screen.queryByRole("link", { name: "Nueva factura" })).not.toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Nueva factura" })).toHaveLength(2);
    unmount();

    renderWithTenant(<DocumentList type="01" />, { role: "AUDITOR" });
    await waitFor(() => expect(screen.getByText("Aún no se ha emitido ninguna factura.")).toBeInTheDocument());
    expect(screen.queryByRole("link", { name: "Nueva factura" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Nueva factura" })).not.toBeInTheDocument();
    // Sin nada que emitir, una sola pestaña no hace falta.
    expect(screen.queryByRole("navigation", { name: "Facturas" })).not.toBeInTheDocument();
  });

  it("does not offer to issue what the subscription leaves out, and says why", async () => {
    stubApi({ "GET /documents": () => page([]) });
    route.pathname = "/documents/invoices";
    renderWithTenant(<DocumentList type="01" />, { subscription: subscription({ modules: ["CREDIT_NOTE"] }) });

    expect(await screen.findByText("Aún no se ha emitido ninguna factura.")).toBeInTheDocument();
    expect(screen.getByText(/no incluye este tipo de comprobante/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Nueva factura" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Nueva factura" })).not.toBeInTheDocument();
    expect(screen.queryByRole("navigation", { name: "Facturas" })).not.toBeInTheDocument();
  });

  it("with the subscription inactive lists what was issued but offers nothing to issue", async () => {
    stubApi({ "GET /documents": () => page([summary(1, "AUTHORIZED")]) });
    route.pathname = "/documents/invoices";
    renderWithTenant(<DocumentList type="01" />, { subscription: subscription({ status: "SUSPENDED", active: false }) });

    expect(await screen.findByText("Cliente 1")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Nueva factura" })).not.toBeInTheDocument();
    // El aviso de la suscripción lo pone el marco de la aplicación, no cada lista.
    expect(screen.queryByText(/no incluye este tipo/)).not.toBeInTheDocument();
  });

  it.each([
    ["04", "Notas de crédito", "Nueva nota de crédito", "/documents/credit-notes/new"],
    ["05", "Notas de débito", "Nueva nota de débito", "/documents/debit-notes/new"],
  ] as const)("offers to issue type %s with the button of the list, not with a tab", async (type, title, label, href) => {
    stubApi({ "GET /documents": () => page([{ ...summary(1, "AUTHORIZED"), documentType: type }]) });
    const { unmount } = renderWithTenant(<DocumentList type={type} />);
    expect(await screen.findByText("Cliente 1")).toBeInTheDocument();
    // Con comprobantes en la lista solo queda el del encabezado.
    expect(screen.getByRole("link", { name: label })).toHaveAttribute("href", href);
    expect(screen.queryByRole("navigation", { name: title })).not.toBeInTheDocument();
    unmount();

    renderWithTenant(<DocumentList type={type} />, { role: "AUDITOR" });
    expect(await screen.findByText("Cliente 1")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: label })).not.toBeInTheDocument();
  });

  it.each([
    ["06", "Guías de remisión", "La plataforma todavía no emite guías de remisión."],
    ["03", "Liquidaciones de compra", "La plataforma todavía no emite liquidaciones de compra."],
    ["07", "Retenciones", "La plataforma todavía no emite retenciones."],
  ] as const)("lists type %s without offering to issue what the platform cannot", async (type, title, notice) => {
    const api = stubApi({ "GET /documents": () => page([]) });
    renderWithTenant(<DocumentList type={type} />);

    expect(await screen.findByRole("heading", { name: title })).toBeInTheDocument();
    expect(screen.getByText(notice)).toBeInTheDocument();
    await waitFor(() => expect(api.to("GET", "/documents")[0]?.query.get("documentType")).toBe(type));
    expect(screen.queryByRole("link", { name: /^Nueva/ })).not.toBeInTheDocument();
  });

  it("names the other party as each type does, and leaves a missing total blank", async () => {
    stubApi({ "GET /documents": () => page([{ ...summary(1, "AUTHORIZED"), documentType: "07", total: null }]) });
    renderWithTenant(<DocumentList type="07" />);

    expect(await screen.findByRole("columnheader", { name: "Sujeto retenido" })).toBeInTheDocument();
    expect(screen.queryByRole("columnheader", { name: "Tipo" })).not.toBeInTheDocument();
    expect(screen.getByText("—", { selector: "td.num" })).toBeInTheDocument();
  });

  it("opens the invoice editor in a window, from the button or from the address", async () => {
    stubApi({
      "GET /documents": () => page([]),
      "GET /taxpayers": () => json(200, []),
      "GET /catalogs/tax-rates": () => json(200, []),
      "GET /catalogs/payment-methods": () => json(200, []),
    });
    route.pathname = "/documents/invoices";
    const { unmount } = renderWithTenant(<DocumentList type="01" />);
    await screen.findByText("Aún no se ha emitido ninguna factura.");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await userEvent.click(screen.getAllByRole("button", { name: "Nueva factura" })[0]!);
    expect(screen.getByRole("dialog", { name: "Nueva factura" })).toBeInTheDocument();
    expect(await screen.findByRole("button", { name: "Emitir factura" })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cerrar" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    unmount();

    route.search = "?factura=nueva";
    try {
      renderWithTenant(<DocumentList type="01" />);
      expect(await screen.findByRole("dialog", { name: "Nueva factura" })).toBeInTheDocument();
    }
    finally {
      route.search = "";
    }
  });
});
