"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import { Field } from "@/components/Field";
import { ErrorNotice } from "@/components/Notice";
import {
  orderedModules,
  STATUSES,
  SUBMODULES,
  type Submodule,
  type Subscription,
  type SubscriptionStatus,
} from "@/lib/subscriptions";
import { useApi } from "@/lib/useApi";

/** « y cambian también en …» cuando la cuenta tiene más empresas que esta. */
function otherCompanies(companies: number): string {
  if (companies <= 1) {
    return "";
  }
  return companies === 2 ? " y cambian también en su otra empresa" : ` y cambian también en sus otras ${companies - 1} empresas`;
}

/**
 * Plan, estado y vigencia de la cuenta que paga la empresa (cambian para todas sus empresas) y submódulos
 * de la empresa.
 */
export function SubscriptionForm({
  subscription,
  onSaved,
  onCancel,
}: {
  subscription: Subscription;
  onSaved: (subscription: Subscription) => void;
  onCancel: () => void;
}) {
  const [plan, setPlan] = useState(subscription.plan);
  const [status, setStatus] = useState<SubscriptionStatus>(subscription.status);
  const [validUntil, setValidUntil] = useState(subscription.validUntil ?? "");
  const [modules, setModules] = useState<Submodule[]>(() => orderedModules(subscription.modules));
  const plans = useApi(() => unwrap(api.GET("/admin/plans")), []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);

  function toggle(code: Submodule, on: boolean) {
    setModules((current) => orderedModules(on ? [...current, code] : current.filter((module) => module !== code)));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      const saved = await unwrap(
        api.PUT("/admin/subscriptions/{tenantId}", {
          params: { path: { tenantId: subscription.tenantId } },
          body: { plan, status, validUntil: validUntil === "" ? null : validUntil, modules },
        }),
      );
      onSaved(saved);
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  // Se puede pasar a un plan que se ofrece; el que ya tiene lo conserva aunque no se ofrezca.
  const others = (plans.data ?? []).filter((option) => option.offered || option.code === subscription.plan);
  const options = others.some((option) => option.code === subscription.plan)
    ? others
    : [{ code: subscription.plan, name: subscription.planName }, ...others];
  const inactive = status === "SUSPENDED" || status === "CANCELLED";

  return (
    <>
      <p className="lead">
        {subscription.tenantName}
        {subscription.ruc ? ` · RUC ${subscription.ruc}` : ""}
      </p>
      <p className="field-hint">
        El plan, el estado y la vigencia son de la cuenta {subscription.accountEmail}
        {otherCompanies(subscription.companiesUsed)}. Los submódulos son solo de esta empresa.
      </p>
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Plan" error={fieldErrors.plan}>
          <select value={plan} onChange={(event) => setPlan(event.target.value)}>
            {options.map((option) => (
              <option key={option.code} value={option.code}>
                {option.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Estado" error={fieldErrors.status} hint={inactive ? "Mientras esté así, ninguna empresa de la cuenta puede emitir." : undefined}>
          <select value={status} onChange={(event) => setStatus(event.target.value as SubscriptionStatus)}>
            {STATUSES.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Vigente hasta" hint="Vacío: sin vencimiento." error={fieldErrors.validUntil}>
          <input type="date" value={validUntil} onChange={(event) => setValidUntil(event.target.value)} />
        </Field>
        <fieldset className="wide">
          <legend>Submódulos habilitados</legend>
          <div className="module-grid">
            {SUBMODULES.map((module) => (
              <label key={module.code} className="check">
                <input type="checkbox" checked={modules.includes(module.code)} onChange={(event) => toggle(module.code, event.target.checked)} />
                {module.label}
              </label>
            ))}
          </div>
          {modules.length === 0 ? <p className="field-hint">Sin submódulos, la empresa no puede emitir ningún comprobante.</p> : null}
          {fieldErrors.modules ? <p className="field-error">{fieldErrors.modules}</p> : null}
        </fieldset>
        <div className="actions wide">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Guardando…" : "Guardar cambios"}
          </button>
          <button type="button" className="btn" onClick={onCancel}>
            Cancelar
          </button>
        </div>
      </form>
      <ErrorNotice error={error ?? plans.error} />
    </>
  );
}
