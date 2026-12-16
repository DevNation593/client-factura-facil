"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import type { components } from "@/api/schema";
import { Field } from "@/components/Field";
import { ErrorNotice } from "@/components/Notice";
import { catalogLabel } from "@/lib/catalogLabels";
import { useApi } from "@/lib/useApi";

export type Customer = components["schemas"]["Customer"];

const EMPTY = { idType: "", idNumber: "", name: "", email: "", address: "", phone: "" };

function fromCustomer(customer: Customer | undefined): typeof EMPTY {
  if (!customer) {
    return EMPTY;
  }
  return {
    idType: customer.idType,
    idNumber: customer.idNumber,
    name: customer.name,
    email: customer.email ?? "",
    address: customer.address ?? "",
    phone: customer.phone ?? "",
  };
}

/**
 * Datos de un cliente, para registrarlo o corregirlo. Va dentro de una ventana: en la lista de
 * clientes y en la factura, donde el cliente nuevo queda elegido al guardarlo.
 */
export function CustomerForm({
  customer,
  onSaved,
  onCancel,
}: {
  /** El cliente que se corrige; sin él, se registra uno nuevo. */
  customer?: Customer;
  onSaved: (customer: Customer) => void;
  onCancel: () => void;
}) {
  const idTypes = useApi(() => unwrap(api.GET("/catalogs/identification-types")), []);
  const [form, setForm] = useState(() => fromCustomer(customer));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);
  const editing = customer !== undefined;

  function set(name: keyof typeof EMPTY, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    // La ventana de la factura va dentro del formulario de la factura: este envío no debe llegar a él.
    event.stopPropagation();
    if (saving) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      const body = {
        idType: form.idType || (idTypes.data?.[0]?.code ?? ""),
        idNumber: form.idNumber.trim(),
        name: form.name.trim(),
        email: form.email.trim() || null,
        address: form.address.trim() || null,
        phone: form.phone.trim() || null,
      };
      const saved = customer
        ? await unwrap(api.PUT("/customers/{id}", { params: { path: { id: customer.id } }, body }))
        : await unwrap(api.POST("/customers", { body }));
      onSaved(saved);
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  const code = error instanceof ApiError ? error.errorCode : undefined;
  const idNumberError
    = code === "IDENTIFICATION_INVALID" ? "El número no corresponde al tipo de identificación elegido."
    : code === "CUSTOMER_ALREADY_EXISTS" ? "Ya existe un cliente con esa identificación."
    : error instanceof ApiError ? error.fieldErrors.idNumber
    : undefined;
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};

  return (
    <>
      <p className="lead">Con el correo, el cliente recibe la factura y su RIDE en cuanto el SRI la autoriza.</p>
      <ErrorNotice error={idTypes.error} />
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Tipo de identificación" error={fieldErrors.idType}>
          <select value={form.idType || (idTypes.data?.[0]?.code ?? "")} onChange={(event) => set("idType", event.target.value)}>
            {idTypes.data?.map((type) => (
              <option key={type.code} value={type.code}>
                {catalogLabel(type.name)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Número de identificación" error={idNumberError}>
          <input value={form.idNumber} onChange={(event) => set("idNumber", event.target.value)} maxLength={20} required autoFocus />
        </Field>
        <Field label="Nombre o razón social" className="wide" error={fieldErrors.name}>
          <input value={form.name} onChange={(event) => set("name", event.target.value)} maxLength={300} required />
        </Field>
        <Field label="Correo" hint="Opcional." error={fieldErrors.email}>
          <input type="email" value={form.email} onChange={(event) => set("email", event.target.value)} maxLength={254} />
        </Field>
        <Field label="Teléfono" hint="Opcional." error={fieldErrors.phone}>
          <input value={form.phone} onChange={(event) => set("phone", event.target.value)} maxLength={30} />
        </Field>
        <Field label="Dirección" hint="Opcional." className="wide" error={fieldErrors.address}>
          <input value={form.address} onChange={(event) => set("address", event.target.value)} maxLength={300} />
        </Field>
        <div className="actions wide">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {editing ? "Guardar cambios" : "Registrar cliente"}
          </button>
          <button type="button" className="btn" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
      {error !== undefined && idNumberError === undefined ? <ErrorNotice error={error} /> : null}
    </>
  );
}
