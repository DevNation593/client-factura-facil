"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import { Field } from "@/components/Field";
import { ErrorNotice, Notice } from "@/components/Notice";
import { compare, format, parse } from "@/lib/decimal";
import type { Plan } from "@/lib/plans";
import {
  ecuadorToday,
  payablePlans,
  PERIODS,
  priceFor,
  SUBSCRIPTION_PAYMENT_METHODS,
  type PaymentPeriod,
  type SubscriptionPayment,
  type SubscriptionPaymentMethod,
} from "@/lib/subscriptionPayments";
import type { Subscription } from "@/lib/subscriptions";

/** Un importe mayor que cero con dos decimales, o null si no se entiende. */
function amountOf(text: string): string | null {
  const value = parse(text.trim(), 2);
  return value === null || compare(value, { units: BigInt(0), scale: 0 }) <= 0 ? null : format(value, 2);
}

/** Registro de un pago recibido. El importe se propone con el precio del plan y se puede cambiar. */
export function PaymentForm({
  subscription,
  plans,
  onSaved,
  onCancel,
}: {
  subscription: Subscription;
  plans: readonly Plan[];
  onSaved: (payment: SubscriptionPayment) => void;
  onCancel: () => void;
}) {
  const options = payablePlans(plans, subscription.plan);
  const today = ecuadorToday();
  // La misma clave mientras el formulario siga abierto: reintentar no registra el pago dos veces.
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [planCode, setPlanCode] = useState((options.find((option) => option.code === subscription.plan) ?? options[0])?.code ?? "");
  const [wantedPeriod, setPeriod] = useState<PaymentPeriod>("MONTHLY");
  /** Lo escrito a mano; sin ello, el precio del plan. */
  const [typedAmount, setTypedAmount] = useState<string | undefined>(undefined);
  const [paidOn, setPaidOn] = useState(today);
  const [method, setMethod] = useState<SubscriptionPaymentMethod>("TRANSFER");
  const [reference, setReference] = useState("");
  const [note, setNote] = useState("");
  const [local, setLocal] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);

  const plan = options.find((option) => option.code === planCode);
  if (!plan) {
    return (
      <>
        <Notice kind="warning">No hay planes de pago que se ofrezcan. Cree uno en Planes.</Notice>
        <div className="actions">
          <button type="button" className="btn" onClick={onCancel}>
            Volver
          </button>
        </div>
      </>
    );
  }
  const periods = PERIODS.filter((option) => priceFor(plan, option.code) !== null);
  const period = periods.some((option) => option.code === wantedPeriod) ? wantedPeriod : periods[0]!.code;
  const amount = typedAmount ?? priceFor(plan, period) ?? "";

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) {
      return;
    }
    const received = amountOf(amount);
    const problems: Record<string, string> = {};
    if (received === null) {
      problems.amount = "Escriba lo recibido con punto decimal, por ejemplo 10.35.";
    }
    if (paidOn === "" || paidOn > today) {
      problems.paidOn = "Indique el día en que pagó; no puede ser futuro.";
    }
    setLocal(problems);
    if (received === null || Object.keys(problems).length > 0) {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      onSaved(
        await unwrap(
          api.POST("/admin/subscriptions/{tenantId}/payments", {
            params: { path: { tenantId: subscription.tenantId }, header: { "Idempotency-Key": idempotencyKey } },
            body: {
              plan: planCode,
              period,
              amount: received,
              paidOn,
              method,
              reference: reference.trim() || null,
              note: note.trim() || null,
            },
          }),
        ),
      );
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  const code = error instanceof ApiError ? error.errorCode : undefined;
  const fieldErrors = error instanceof ApiError ? error.fieldErrors : {};
  const warnings = [
    subscription.status === "SUSPENDED" || subscription.status === "CANCELLED"
      ? `La cuenta está ${subscription.status === "SUSPENDED" ? "suspendida" : "cancelada"}: al registrar el pago vuelve a estar activa.`
      : null,
    planCode === subscription.plan ? null : `La cuenta pasa al registrar el pago de ${subscription.planName} a ${plan.name}.`,
  ].filter((warning) => warning !== null);

  return (
    <>
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Plan" error={fieldErrors.plan}>
          <select value={planCode} onChange={(event) => setPlanCode(event.target.value)}>
            {options.map((option) => (
              <option key={option.code} value={option.code}>
                {option.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Periodo pagado" error={fieldErrors.period}>
          <select value={period} onChange={(event) => setPeriod(event.target.value as PaymentPeriod)}>
            {periods.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Importe recibido" hint="En dólares. Se propone el precio del plan, sin IVA." error={local.amount ?? fieldErrors.amount}>
          <input value={amount} onChange={(event) => setTypedAmount(event.target.value)} inputMode="decimal" maxLength={11} required />
        </Field>
        <Field label="Fecha del pago" error={local.paidOn ?? fieldErrors.paidOn}>
          <input type="date" value={paidOn} max={today} onChange={(event) => setPaidOn(event.target.value)} required />
        </Field>
        <Field label="Forma de pago" error={fieldErrors.method}>
          <select value={method} onChange={(event) => setMethod(event.target.value as SubscriptionPaymentMethod)}>
            {SUBSCRIPTION_PAYMENT_METHODS.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Referencia" hint="Número de la transferencia o del depósito." error={fieldErrors.reference}>
          <input value={reference} onChange={(event) => setReference(event.target.value)} maxLength={100} />
        </Field>
        <Field label="Nota" className="wide" error={fieldErrors.note}>
          <input value={note} onChange={(event) => setNote(event.target.value)} maxLength={500} />
        </Field>
        <p className="field-hint wide">
          Si la cuenta estaba vigente el día del pago, el periodo empieza al terminar su vigencia; si no, ese mismo día.
        </p>
        {warnings.length > 0 ? (
          <div className="wide">
            <Notice kind="warning">{warnings.join(" ")}</Notice>
          </div>
        ) : null}
        <div className="actions wide">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "Registrando…" : "Registrar pago"}
          </button>
          <button type="button" className="btn" onClick={onCancel} disabled={saving}>
            Cancelar
          </button>
        </div>
      </form>
      {code === "IDEMPOTENCY_KEY_REUSED" ? (
        <Notice kind="error">Este pago ya quedó registrado con los datos del primer envío. Cancele y revíselo en el historial.</Notice>
      ) : (
        <ErrorNotice error={error} />
      )}
    </>
  );
}
