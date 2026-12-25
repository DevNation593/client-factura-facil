"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import { Field } from "@/components/Field";
import { ErrorNotice, Notice } from "@/components/Notice";
import { format, parse } from "@/lib/decimal";
import { accountsLabel, FREE_PLAN, type Plan } from "@/lib/plans";

const PRICE_ERROR = "Escriba el precio con punto decimal, por ejemplo 12.50.";

/** Un precio con dos decimales como los pide la API, o null si no se entiende. */
function price(text: string): string | null {
  const value = parse(text.trim(), 2);
  return value === null ? null : format(value, 2);
}

/** Datos de un plan, para crearlo o cambiarlo. */
export function PlanForm({
  plan,
  nextPosition,
  onSaved,
  onCancel,
}: {
  /** El plan que se cambia; sin él, se crea uno. */
  plan?: Plan;
  /** Orden que se propone a un plan nuevo: después de los que hay. */
  nextPosition: number;
  onSaved: (plan: Plan) => void;
  onCancel: () => void;
}) {
  const [name, setName] = useState(plan?.name ?? "");
  const [description, setDescription] = useState(plan?.description ?? "");
  const [monthlyPrice, setMonthlyPrice] = useState(plan?.monthlyPrice ?? "");
  const [yearlyPrice, setYearlyPrice] = useState(plan?.yearlyPrice ?? "");
  const [unlimited, setUnlimited] = useState(plan ? plan.documentsQuota === null : false);
  const [quota, setQuota] = useState(plan?.documentsQuota?.toString() ?? "");
  const [offered, setOffered] = useState(plan?.offered ?? true);
  const [featured, setFeatured] = useState(plan?.featured ?? false);
  const [position, setPosition] = useState(String(plan?.position ?? nextPosition));
  const [local, setLocal] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);
  const free = plan?.code === FREE_PLAN;

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) {
      return;
    }
    const month = price(monthlyPrice);
    const year = yearlyPrice.trim() === "" ? null : price(yearlyPrice);
    const problems: Record<string, string> = {};
    if (name.trim() === "") {
      problems.name = "Escriba el nombre del plan.";
    }
    if (month === null) {
      problems.monthlyPrice = PRICE_ERROR;
    }
    if (year === null && yearlyPrice.trim() !== "") {
      problems.yearlyPrice = PRICE_ERROR;
    }
    if (!unlimited && !/^[1-9][0-9]{0,6}$/.test(quota.trim())) {
      problems.documentsQuota = "Escriba cuántos comprobantes, o marque que no tiene límite.";
    }
    if (!/^[0-9]{1,3}$/.test(position.trim())) {
      problems.position = "Un número entre 0 y 999.";
    }
    setLocal(problems);
    if (month === null || Object.keys(problems).length > 0) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      const body = {
        name: name.trim(),
        description: description.trim(),
        monthlyPrice: month,
        yearlyPrice: year,
        documentsQuota: unlimited ? null : Number(quota.trim()),
        offered,
        featured,
        position: Number(position.trim()),
      };
      const saved = plan
        ? await unwrap(api.PUT("/admin/plans/{code}", { params: { path: { code: plan.code } }, body }))
        : await unwrap(api.POST("/admin/plans", { body }));
      onSaved(saved);
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  const code = error instanceof ApiError ? error.errorCode : undefined;
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  const newQuota = unlimited ? null : Number(quota.trim());
  const quotaChanges = plan !== undefined && plan.accounts > 0 && newQuota !== plan.documentsQuota;

  return (
    <>
      <form className="form" onSubmit={submit} noValidate>
        <Field
          label="Nombre"
          error={local.name ?? (code === "PLAN_NAME_TAKEN" ? "Ya hay un plan con ese nombre." : fieldErrors.name)}
        >
          <input value={name} onChange={(event) => setName(event.target.value)} maxLength={60} required autoFocus />
        </Field>
        <Field label="Orden en la portada" hint="De menor a mayor." error={local.position ?? fieldErrors.position}>
          <input value={position} onChange={(event) => setPosition(event.target.value)} inputMode="numeric" maxLength={3} required />
        </Field>
        <Field label="Descripción" className="wide" hint="Para quién es. Sale en la portada." error={fieldErrors.description}>
          <input value={description} onChange={(event) => setDescription(event.target.value)} maxLength={200} />
        </Field>
        <Field
          label="Precio al mes"
          hint={free ? "El plan de las cuentas nuevas no lleva precio." : "En dólares, sin IVA. No cambia pagos ya recibidos."}
          error={local.monthlyPrice ?? fieldErrors.monthlyPrice}
        >
          <input value={monthlyPrice} onChange={(event) => setMonthlyPrice(event.target.value)} inputMode="decimal" maxLength={11} disabled={free} required />
        </Field>
        <Field label="Precio al año" hint={free ? undefined : "Vacío: solo se paga por mes."} error={local.yearlyPrice ?? fieldErrors.yearlyPrice}>
          <input value={yearlyPrice} onChange={(event) => setYearlyPrice(event.target.value)} inputMode="decimal" maxLength={11} disabled={free} />
        </Field>
        <Field
          label="Comprobantes al mes"
          hint="Los que el SRI autoriza en producción."
          error={local.documentsQuota ?? fieldErrors.documentsQuota}
        >
          <input value={unlimited ? "" : quota} onChange={(event) => setQuota(event.target.value)} inputMode="numeric" maxLength={7} disabled={unlimited} />
        </Field>
        <fieldset className="wide">
          <legend>Opciones</legend>
          <div className="module-grid">
            <label className="check">
              <input type="checkbox" checked={unlimited} onChange={(event) => setUnlimited(event.target.checked)} />
              Sin límite de comprobantes
            </label>
            <label className="check">
              <input type="checkbox" checked={offered} onChange={(event) => setOffered(event.target.checked)} disabled={free} />
              Se ofrece
            </label>
            <label className="check">
              <input type="checkbox" checked={featured} onChange={(event) => setFeatured(event.target.checked)} />
              Recomendado
            </label>
          </div>
          {offered ? null : (
            <p className="field-hint">No sale en la portada ni se puede asignar a otras cuentas. Quien ya lo tiene lo conserva.</p>
          )}
        </fieldset>
        {quotaChanges ? (
          <div className="wide">
            <Notice kind="warning">
              {`El cupo nuevo vale al guardar para ${accountsLabel(plan.accounts)} con este plan. Quien ya lo haya superado este mes no podrá emitir en producción.`}
            </Notice>
          </div>
        ) : null}
        <div className="actions wide">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Guardando…" : plan ? "Guardar cambios" : "Crear plan"}
          </button>
          <button type="button" className="btn" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
      {code === "PLAN_NAME_TAKEN" ? null : <ErrorNotice error={error} />}
    </>
  );
}
