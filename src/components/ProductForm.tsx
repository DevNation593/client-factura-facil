"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import type { components } from "@/api/schema";
import { Field } from "@/components/Field";
import { ErrorNotice } from "@/components/Notice";
import { format, formatUnitPrice, parse } from "@/lib/decimal";

export type Product = components["schemas"]["Product"];
type TaxRate = components["schemas"]["TaxRate"];

const SKU = /^[A-Za-z0-9._-]{1,25}$/;

const EMPTY = { sku: "", name: "", unitPrice: "", ivaRateCode: "" };

/** Datos de un producto, para registrarlo o corregirlo, dentro de una ventana. */
export function ProductForm({
  product,
  rates,
  onSaved,
  onCancel,
}: {
  /** El producto que se corrige; sin él, se registra uno nuevo. */
  product?: Product;
  rates: TaxRate[] | undefined;
  onSaved: (product: Product) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState(() =>
    product ? { sku: product.sku, name: product.name, unitPrice: formatUnitPrice(product.unitPrice), ivaRateCode: product.ivaRateCode } : EMPTY,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);
  const [local, setLocal] = useState<{ sku?: string; unitPrice?: string; ivaRateCode?: string }>({});
  const editing = product !== undefined;

  function set(name: keyof typeof EMPTY, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    event.stopPropagation();
    if (saving) {
      return;
    }
    const price = parse(form.unitPrice, 6);
    const problems: { sku?: string; unitPrice?: string; ivaRateCode?: string } = {};
    if (!SKU.test(form.sku)) {
      problems.sku = "Hasta 25 caracteres: letras, números, punto, guion y guion bajo.";
    }
    if (price === null) {
      problems.unitPrice = "Escriba el precio con punto decimal y sin signos, por ejemplo 12.50 (hasta 6 decimales).";
    }
    if (form.ivaRateCode === "") {
      // No se elige por el usuario: la primera del catálogo es 0 %, y un producto mal gravado se nota tarde.
      problems.ivaRateCode = "Elija la tarifa de IVA.";
    }
    setLocal(problems);
    if (price === null || problems.sku || problems.ivaRateCode) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      const body = {
        sku: form.sku,
        name: form.name.trim(),
        unitPrice: format(price, Math.max(2, price.scale)),
        ivaRateCode: form.ivaRateCode,
      };
      const saved = product
        ? await unwrap(api.PUT("/products/{id}", { params: { path: { id: product.id } }, body }))
        : await unwrap(api.POST("/products", { body }));
      onSaved(saved);
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  const code = error instanceof ApiError ? error.errorCode : undefined;
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  const skuError = local.sku ?? (code === "PRODUCT_SKU_TAKEN" ? "Ya existe un producto con ese código." : fieldErrors.sku);

  return (
    <>
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Código" error={skuError}>
          <input value={form.sku} onChange={(event) => set("sku", event.target.value.trim())} maxLength={25} required autoFocus />
        </Field>
        <Field label="Nombre" error={fieldErrors.name}>
          <input value={form.name} onChange={(event) => set("name", event.target.value)} maxLength={300} required />
        </Field>
        <Field label="Precio unitario sin IVA" hint="En dólares, con punto decimal." error={local.unitPrice ?? fieldErrors.unitPrice}>
          <input value={form.unitPrice} onChange={(event) => set("unitPrice", event.target.value)} inputMode="decimal" maxLength={20} required />
        </Field>
        <Field label="Tarifa de IVA" error={local.ivaRateCode ?? fieldErrors.ivaRateCode}>
          <select value={form.ivaRateCode} onChange={(event) => set("ivaRateCode", event.target.value)} required>
            <option value="">Elija la tarifa</option>
            {rates?.map((rate) => (
              <option key={rate.rateCode} value={rate.rateCode}>
                {rate.description}
              </option>
            ))}
          </select>
        </Field>
        <div className="actions wide">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {editing ? "Guardar cambios" : "Registrar producto"}
          </button>
          <button type="button" className="btn" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
      {error !== undefined && code !== "PRODUCT_SKU_TAKEN" ? <ErrorNotice error={error} /> : null}
    </>
  );
}
