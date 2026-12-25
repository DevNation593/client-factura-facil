import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { sessionNavigation } from "@/lib/sessionNavigation";
import { json, stubApi } from "@/test/api";
import { route } from "@/test/navigation";

import { AppShell } from "./AppShell";

const TENANT = { id: "11111111-1111-4111-8111-111111111111", name: "Comercial Andina", status: "ACTIVE", role: "BILLER" };

describe("AppShell", () => {
  it("shows the active company, the user and the sections the role can use", async () => {
    route.pathname = "/catalogs/customers";
    stubApi({ "GET /tenants": () => json(200, [TENANT]) });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByText("Comercial Andina")).toBeInTheDocument();
    expect(screen.getByText("Facturador")).toBeInTheDocument();
    expect(screen.getByText("Ana Pérez")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Clientes" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Facturas" })).not.toHaveAttribute("aria-current");
    // Las integraciones son de quien administra la empresa.
    expect(screen.queryByRole("link", { name: "Integraciones" })).not.toBeInTheDocument();
    expect(screen.getByText("contenido")).toBeInTheDocument();
  });

  it("lists each module with its submodules under it, and nothing else", async () => {
    route.pathname = "/documents/credit-notes/new";
    stubApi({ "GET /tenants": () => json(200, [{ ...TENANT, role: "ADMIN" }]) });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );
    await screen.findByText("Comercial Andina");

    const nav = screen.getByRole("navigation", { name: "Secciones" });
    const modules = within(nav).getAllByRole("group");
    expect(
      modules.map((group) => [
        group.getAttribute("aria-labelledby") ? document.getElementById(group.getAttribute("aria-labelledby")!)?.textContent : null,
        within(group)
          .getAllByRole("link")
          .map((link) => link.getAttribute("href")),
      ]),
    ).toEqual([
      [
        "Comprobantes",
        [
          "/documents/invoices",
          "/documents/credit-notes",
          "/documents/debit-notes",
          "/documents/waybills",
          "/documents/purchase-settlements",
          "/documents/withholdings",
        ],
      ],
      ["Catálogos", ["/catalogs/customers", "/catalogs/products", "/catalogs/imports"]],
      ["Configuración", ["/settings/companies", "/settings/issuer", "/settings/certificate", "/settings/integrations"]],
    ]);
    const links = within(nav).getAllByRole("link");
    expect(links).toHaveLength(13);
    expect(links.filter((link) => !link.querySelector("svg")).map((link) => link.textContent)).toEqual([]);
    // Emitir una nota es parte de su submódulo: este queda marcado.
    expect(within(nav).getByRole("link", { name: "Notas de crédito" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getByRole("link", { name: "Notas de débito" })).not.toHaveAttribute("aria-current");
    expect(within(nav).queryByRole("link", { name: /^Nueva/ })).not.toBeInTheDocument();
  });

  it("lists only the document submodules the company's subscription includes", async () => {
    route.pathname = "/documents/invoices";
    stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () =>
        json(200, { plan: "SME", status: "ACTIVE", validUntil: null, active: true, modules: ["INVOICE", "WITHHOLDING"], documentsUsed: 3, documentsQuota: 250, companiesUsed: 1, companiesLimit: 3 }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    const nav = await screen.findByRole("navigation", { name: "Secciones" });
    await waitFor(() => expect(within(nav).queryByRole("link", { name: "Notas de crédito" })).not.toBeInTheDocument());
    const documents = within(nav).getAllByRole("group")[0]!;
    expect(within(documents).getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/documents/invoices",
      "/documents/withholdings",
    ]);
    // Lo demás no depende de la suscripción.
    expect(within(nav).getByRole("link", { name: "Clientes" })).toBeInTheDocument();
    expect(screen.queryByText(/no está activa/)).not.toBeInTheDocument();
  });

  it("warns over every screen when the subscription is not active", async () => {
    route.pathname = "/catalogs/customers";
    const api = stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () =>
        json(200, { plan: "FREE", status: "ACTIVE", validUntil: "2026-01-31", active: false, modules: ["INVOICE"], documentsUsed: 0, documentsQuota: 15, companiesUsed: 1, companiesLimit: 1 }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByText(/La suscripción de su cuenta no está activa/)).toBeInTheDocument();
    expect(screen.getByText("contenido")).toBeInTheDocument();
    // La pide con la empresa activa.
    expect(api.to("GET", "/tenants/current/subscription")[0]?.headers.get("X-Tenant-Id")).toBe(TENANT.id);
  });

  it("warns over every screen when the account used up this month's quota", async () => {
    route.pathname = "/catalogs/customers";
    stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () =>
        json(200, { plan: "ENTREPRENEUR", status: "ACTIVE", validUntil: null, active: true, modules: ["INVOICE"], documentsUsed: 80, documentsQuota: 80, companiesUsed: 1, companiesLimit: 1 }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByText(/ya se autorizaron los 80 comprobantes de su plan/)).toBeInTheDocument();
    expect(screen.getByText("contenido")).toBeInTheDocument();
  });

  it("reads the month's usage again on returning to the tab and on moving to another screen", async () => {
    route.pathname = "/catalogs/customers";
    let used = 14;
    const api = stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () =>
        json(200, { plan: "FREE", status: "ACTIVE", validUntil: null, active: true, modules: ["INVOICE"], documentsUsed: used, documentsQuota: 15, companiesUsed: 1, companiesLimit: 1 }),
    });
    // Un elemento nuevo en cada render: con el mismo, React no vuelve a pintar el menú al cambiar de ruta.
    const shell = () => (
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>
    );
    const { rerender } = render(shell());
    await waitFor(() => expect(api.to("GET", "/tenants/current/subscription")).toHaveLength(1));
    expect(screen.queryByText(/comprobantes de su plan/)).not.toBeInTheDocument();

    // Se autorizó el último del cupo en otra pestaña: al volver a esta, el aviso aparece.
    used = 15;
    fireEvent.focus(window);
    expect(await screen.findByText(/ya se autorizaron los 15 comprobantes de su plan/)).toBeInTheDocument();

    // Empezó el mes: al pasar a otra pantalla, el aviso se va.
    used = 0;
    route.pathname = "/catalogs/products";
    rerender(shell());
    await waitFor(() => expect(screen.queryByText(/comprobantes de su plan/)).not.toBeInTheDocument());
    expect(api.to("GET", "/tenants/current/subscription")).toHaveLength(3);
  });

  it("does not warn about the quota on the Empresa plan, which has no limit", async () => {
    route.pathname = "/catalogs/customers";
    stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () =>
        json(200, { plan: "ENTERPRISE", status: "ACTIVE", validUntil: null, active: true, modules: ["INVOICE"], documentsUsed: 5000, documentsQuota: null, companiesUsed: 1, companiesLimit: 10 }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByText("contenido")).toBeInTheDocument();
    await waitFor(() => expect(screen.getByRole("navigation", { name: "Secciones" })).toBeInTheDocument());
    expect(screen.queryByText(/comprobantes de su plan/)).not.toBeInTheDocument();
  });

  it("does not hide anything if the subscription cannot be read", async () => {
    route.pathname = "/documents/invoices";
    stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "GET /tenants/current/subscription": () => json(500, { status: 500, errorCode: "INTERNAL_ERROR", correlationId: "x" }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );
    await screen.findByText("Comercial Andina");
    expect(screen.getByRole("link", { name: "Notas de débito" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Retenciones" })).toBeInTheDocument();
  });

  it("offers the integrations to whoever manages the company", async () => {
    route.pathname = "/settings/integrations";
    stubApi({ "GET /tenants": () => json(200, [{ ...TENANT, role: "ADMIN" }]) });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByRole("link", { name: "Integraciones" })).toHaveAttribute("aria-current", "page");
    // No hay pantalla de equipo: cada usuario trabaja en las empresas que crea.
    expect(screen.queryByRole("link", { name: "Equipo" })).not.toBeInTheDocument();
  });

  it("shows an auditor every list, since an auditor reviews what was issued", async () => {
    route.pathname = "/documents/invoices";
    stubApi({ "GET /tenants": () => json(200, [{ ...TENANT, role: "AUDITOR" }]) });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );

    expect(await screen.findByText("Auditor")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Facturas" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Retenciones" })).toHaveAttribute("href", "/documents/withholdings");
  });

  it("opens the menu on a phone with its button and closes it on reaching another screen", async () => {
    route.pathname = "/documents/invoices";
    stubApi({ "GET /tenants": () => json(200, [TENANT]) });
    // Un elemento nuevo en cada render: con el mismo, React no vuelve a pintar el marco.
    const shell = () => (
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>
    );
    const { rerender } = render(shell());
    await screen.findByText("Comercial Andina");
    const toggle = screen.getByRole("button", { name: "Menú" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveAttribute("aria-controls", "menu-principal");

    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    route.pathname = "/catalogs/products";
    rerender(shell());
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");

    // Volver a la pantalla donde se abrió (con Atrás, por ejemplo) no lo abre otra vez.
    route.pathname = "/documents/invoices";
    rerender(shell());
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");
  });

  it("signs out and leaves for the address the server gives", async () => {
    const leave = vi.spyOn(sessionNavigation, "leave").mockImplementation(() => {});
    const api = stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "POST /auth/logout": () => json(200, { redirectTo: "http://localhost:8081/realms/einvoice/protocol/openid-connect/logout?client_id=einvoice-web" }),
    });
    render(
      <AppShell userName="Ana Pérez">
        <p>contenido</p>
      </AppShell>,
    );
    await screen.findByText("Comercial Andina");

    await userEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));

    await waitFor(() =>
      expect(leave).toHaveBeenCalledWith("http://localhost:8081/realms/einvoice/protocol/openid-connect/logout?client_id=einvoice-web"),
    );
    expect(api.to("POST", "/auth/logout")).toHaveLength(1);
  });

  it("still leaves the application if signing out fails", async () => {
    const leave = vi.spyOn(sessionNavigation, "leave").mockImplementation(() => {});
    stubApi({
      "GET /tenants": () => json(200, [TENANT]),
      "POST /auth/logout": () => new Response("caída", { status: 502 }),
    });
    render(
      <AppShell userName={null}>
        <p>contenido</p>
      </AppShell>,
    );
    await screen.findByText("Comercial Andina");

    await userEvent.click(screen.getByRole("button", { name: "Cerrar sesión" }));

    await waitFor(() => expect(leave).toHaveBeenCalledWith("/sign-in"));
  });
});
