import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import { json, problem, stubApi } from "@/test/api";
import { renderWithTenant } from "@/test/render";

import ProductosPage from "./page";

const RATES = [
  { taxCode: "2", rateCode: "4", description: "15%", rate: "15.00" },
  { taxCode: "2", rateCode: "0", description: "0%", rate: "0.00" },
];

// Como lo devuelve la API: el precio con seis decimales.
const PRODUCT = { id: "eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee", sku: "SRV-001", name: "Servicio de consultoría", unitPrice: "10.000000", ivaRateCode: "4" };

function page(items: unknown[]) {
  return json(200, { items, page: 0, size: 20, total: items.length });
}

describe("Productos", () => {
  it("registers a product with a tax rate from the catalogue", async () => {
    let stored: unknown[] = [];
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page(stored),
      "POST /products": () => {
        stored = [PRODUCT];
        return json(201, PRODUCT);
      },
    });
    renderWithTenant(<ProductosPage />);
    expect(await screen.findByText(/Aún no hay productos\./)).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Nuevo producto" }));
    expect(screen.getByRole("dialog", { name: "Nuevo producto" })).toBeInTheDocument();
    await userEvent.type(screen.getByLabelText("Código"), "SRV-001");
    await userEvent.type(screen.getByLabelText("Nombre"), "Servicio de consultoría");
    await userEvent.type(screen.getByLabelText("Precio unitario sin IVA"), "10");
    await userEvent.selectOptions(await screen.findByLabelText("Tarifa de IVA"), "15%");
    await userEvent.click(screen.getByRole("button", { name: "Registrar producto" }));

    expect(await screen.findByText("Producto registrado: Servicio de consultoría.")).toBeInTheDocument();
    // El precio viaja como cadena decimal, con al menos dos decimales.
    expect(api.to("POST", "/products")[0]?.body).toEqual({ sku: "SRV-001", name: "Servicio de consultoría", unitPrice: "10.00", ivaRateCode: "4" });
    expect(await screen.findByRole("cell", { name: "15%" })).toBeInTheDocument();
    // Sin ceros de más.
    expect(screen.getByRole("cell", { name: "10.00" })).toBeInTheDocument();
    // Registrado, la ventana se cierra.
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("does not choose the tax rate for the user", async () => {
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page([]),
      "POST /products": () => json(201, PRODUCT),
    });
    renderWithTenant(<ProductosPage />);
    await screen.findByText(/Aún no hay productos\./);
    await userEvent.click(screen.getByRole("button", { name: "Nuevo producto" }));
    const rate = await screen.findByLabelText("Tarifa de IVA");
    await screen.findByRole("option", { name: "15%" });
    expect(rate).toHaveValue("");
    expect(screen.getByRole("option", { name: "Elija la tarifa" })).toBeInTheDocument();

    await userEvent.type(screen.getByLabelText("Código"), "SRV-001");
    await userEvent.type(screen.getByLabelText("Nombre"), "Servicio");
    await userEvent.type(screen.getByLabelText("Precio unitario sin IVA"), "10");
    await userEvent.click(screen.getByRole("button", { name: "Registrar producto" }));

    expect(rate).toHaveAccessibleDescription("Elija la tarifa de IVA.");
    expect(api.to("POST", "/products")).toHaveLength(0);
  });

  it("accepts only a plain decimal price", async () => {
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page([]),
      "POST /products": () => json(201, PRODUCT),
    });
    renderWithTenant(<ProductosPage />);
    await screen.findByText(/Aún no hay productos\./);
    await userEvent.click(screen.getByRole("button", { name: "Nuevo producto" }));
    await userEvent.type(screen.getByLabelText("Código"), "SRV-001");
    await userEvent.type(screen.getByLabelText("Nombre"), "Servicio");
    await userEvent.selectOptions(await screen.findByLabelText("Tarifa de IVA"), "15%");
    const price = screen.getByLabelText("Precio unitario sin IVA");

    for (const bad of ["1,5", "-1", "1e3", "1.1234567"]) {
      await userEvent.clear(price);
      await userEvent.type(price, bad);
      await userEvent.click(screen.getByRole("button", { name: "Registrar producto" }));
      expect(price, bad).toHaveAccessibleDescription(/con punto decimal y sin signos/);
    }
    expect(api.to("POST", "/products")).toHaveLength(0);

    await userEvent.clear(price);
    await userEvent.type(price, "9.333333");
    await userEvent.click(screen.getByRole("button", { name: "Registrar producto" }));

    await screen.findByText(/Producto registrado/);
    expect((api.to("POST", "/products")[0]?.body as { unitPrice: string }).unitPrice).toBe("9.333333");
  });

  it("says when the code is already taken, next to the code", async () => {
    stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page([]),
      "POST /products": () => problem(409, "PRODUCT_SKU_TAKEN"),
    });
    renderWithTenant(<ProductosPage />);
    await screen.findByText(/Aún no hay productos\./);

    await userEvent.click(screen.getByRole("button", { name: "Nuevo producto" }));
    await userEvent.type(screen.getByLabelText("Código"), "SRV-001");
    await userEvent.type(screen.getByLabelText("Nombre"), "Servicio");
    await userEvent.type(screen.getByLabelText("Precio unitario sin IVA"), "10");
    await userEvent.selectOptions(await screen.findByLabelText("Tarifa de IVA"), "15%");
    await userEvent.click(screen.getByRole("button", { name: "Registrar producto" }));

    expect(await screen.findByText("Ya existe un producto con ese código.")).toBeInTheDocument();
    expect(screen.getByLabelText("Código")).toBeInvalid();
  });

  it("searches by name or code", async () => {
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": (call) => (call.query.get("q") === "srv" ? page([PRODUCT]) : page([])),
    });
    renderWithTenant(<ProductosPage />);
    await screen.findByText(/Aún no hay productos\./);

    await userEvent.type(screen.getByLabelText("Buscar producto"), "srv");

    expect(await screen.findByText("Servicio de consultoría")).toBeInTheDocument();
    expect(api.to("GET", "/products").filter((call) => call.query.has("q"))).toHaveLength(1);
  });

  it("only owners and administrators register products", async () => {
    stubApi({ "GET /catalogs/tax-rates": () => json(200, RATES), "GET /products": () => page([PRODUCT]) });
    renderWithTenant(<ProductosPage />, { role: "BILLER" });

    expect(await screen.findByText("Servicio de consultoría")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Nuevo producto" })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Editar a/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Eliminar a/ })).not.toBeInTheDocument();
  });

  it("edits a product in the list", async () => {
    let stored = PRODUCT;
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page([stored]),
      "PUT /products/:id": (call) => {
        stored = { ...stored, ...(call.body as typeof PRODUCT) };
        return json(200, stored);
      },
    });
    renderWithTenant(<ProductosPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Editar a Servicio de consultoría" }));
    expect(screen.getByLabelText("Código")).toHaveValue("SRV-001");
    await userEvent.clear(screen.getByLabelText("Precio unitario sin IVA"));
    await userEvent.type(screen.getByLabelText("Precio unitario sin IVA"), "12.75");
    await userEvent.click(screen.getByRole("button", { name: "Guardar cambios" }));

    expect(await screen.findByRole("cell", { name: "12.75" })).toBeInTheDocument();
    expect(api.to("PUT", `/products/${PRODUCT.id}`)[0]?.body).toMatchObject({ sku: "SRV-001", unitPrice: "12.75" });
  });

  it("asks before deleting a product and removes it from the list", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(true);
    let stored: unknown[] = [PRODUCT];
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page(stored),
      "DELETE /products/:id": () => {
        stored = [];
        return new Response(null, { status: 204 });
      },
    });
    renderWithTenant(<ProductosPage />);
    await userEvent.click(await screen.findByRole("button", { name: "Eliminar a Servicio de consultoría" }));
    expect(await screen.findByText(/Aún no hay productos\./)).toBeInTheDocument();
    expect(api.to("DELETE", `/products/${PRODUCT.id}`)).toHaveLength(1);
    confirm.mockRestore();
  });

  it("loads products from a spreadsheet and shows them", async () => {
    let loaded = false;
    const result = { id: "1", kind: "PRODUCTS", fileName: "a.xlsx", createdBy: null, createdAt: "2026-12-25T15:00:00Z", rowCount: 55, created: 12, updated: 3, unchanged: 40 };
    const api = stubApi({
      "GET /catalogs/tax-rates": () => json(200, RATES),
      "GET /products": () => page(loaded ? [PRODUCT] : []),
      "POST /catalog-imports/products/preview": () => json(200, { rowCount: 55, created: 12, updated: 3, unchanged: 40, errorCount: 0, errors: [], review: "a".repeat(64) }),
      "POST /catalog-imports/products": () => {
        loaded = true;
        return json(201, result);
      },
    });
    renderWithTenant(<ProductosPage />);
    expect(await screen.findByText(/o cárguelos con «Cargar desde Excel»/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Cargar desde Excel" }));
    expect(screen.getByRole("dialog", { name: "Cargar productos desde Excel" })).toBeInTheDocument();
    await userEvent.upload(screen.getByLabelText("Archivo de Excel (.xlsx)"), new File(["x"], "a.xlsx"));
    await userEvent.click(screen.getByRole("button", { name: "Revisar" }));
    await userEvent.click(await screen.findByRole("button", { name: "Confirmar carga" }));

    expect(await screen.findByText("Carga terminada: 12 creados, 3 actualizados y 40 sin cambios.")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(await screen.findAllByRole("row")).toHaveLength(2);
    expect(api.to("GET", "/products").at(-1)?.query.get("page")).toBe("0");
  });

  it.each([["ADMIN", true], ["BILLER", false], ["AUDITOR", false]] as const)("offers the load only to who can register: %s", async (role, allowed) => {
    stubApi({ "GET /catalogs/tax-rates": () => json(200, RATES), "GET /products": () => page([PRODUCT]) });
    renderWithTenant(<ProductosPage />, { role });
    await screen.findAllByRole("row");
    expect(screen.queryAllByRole("button", { name: "Cargar desde Excel" })).toHaveLength(allowed ? 1 : 0);
  });

  describe("closing the window while it loads", () => {
    const preview = { rowCount: 1, created: 1, updated: 0, unchanged: 0, errorCount: 0, errors: [], review: "a".repeat(64) };
    const result = { id: "1", kind: "PRODUCTS", fileName: "a.xlsx", createdBy: null, createdAt: "2026-12-25T15:00:00Z", rowCount: 1, created: 1, updated: 0, unchanged: 0 };

    /** Confirma una carga desde la segunda página y cierra la ventana antes de que responda la API. */
    async function closeWhileLoading() {
      let answer: (response: Response) => void = () => {};
      const api = stubApi({
        "GET /catalogs/tax-rates": () => json(200, RATES),
        "GET /products": (call) => json(200, { items: [PRODUCT], page: Number(call.query.get("page")), size: 20, total: 21 }),
        "POST /catalog-imports/products/preview": () => json(200, preview),
        "POST /catalog-imports/products": () => new Promise<Response>((resolve) => (answer = resolve)),
      });
      renderWithTenant(<ProductosPage />);
      await userEvent.click(await screen.findByRole("button", { name: "Siguiente" }));
      await screen.findByText("Página 2 de 2");
      await userEvent.click(screen.getByRole("button", { name: "Cargar desde Excel" }));
      await userEvent.upload(screen.getByLabelText("Archivo de Excel (.xlsx)"), new File(["x"], "a.xlsx"));
      await userEvent.click(screen.getByRole("button", { name: "Revisar" }));
      await userEvent.click(await screen.findByRole("button", { name: "Confirmar carga" }));
      await waitFor(() => expect(api.to("POST", "/catalog-imports/products")).toHaveLength(1));
      await userEvent.click(screen.getByRole("button", { name: "Cerrar" }));
      return { api, answer: (response: Response) => answer(response) };
    }

    it("still tells that the load failed", async () => {
      const { answer } = await closeWhileLoading();
      answer(problem(409, "CATALOG_IMPORT_STALE", "Los datos cambiaron desde la revisión"));
      expect(await screen.findByRole("alert")).toHaveTextContent("Los datos cambiaron desde la revisión");
    });

    it("tells the result, goes to the first page and leaves a newer window open", async () => {
      const { api, answer } = await closeWhileLoading();
      await userEvent.click(screen.getByRole("button", { name: "Cargar desde Excel" }));
      answer(json(201, result));

      expect(await screen.findByText("Carga terminada: 1 creado, 0 actualizados y 0 sin cambios.")).toBeInTheDocument();
      expect(screen.getByRole("dialog")).toBeInTheDocument();
      expect(await screen.findByText("Página 1 de 2")).toBeInTheDocument();
      await waitFor(() => expect(api.to("GET", "/products").at(-1)?.query.get("page")).toBe("0"));
    });
  });
});
