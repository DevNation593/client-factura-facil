"use client";

import { useState, type FormEvent } from "react";

import { api, unwrap } from "@/api/client";
import { Field } from "@/components/Field";
import { ErrorNotice, Notice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { formatInstant, formatIssueDate } from "@/lib/dates";
import { describeValidity, labelOf, PERIODS, SUBSCRIPTION_PAYMENT_METHODS, type SubscriptionPayment } from "@/lib/subscriptionPayments";
import type { Subscription } from "@/lib/subscriptions";
import { useApi } from "@/lib/useApi";

import { PaymentForm } from "./PaymentForm";

const PAGE_SIZE = 20;

/** Los pagos de la cuenta que paga una empresa: su historial, registrar uno y anular el último. */
export function SubscriptionPayments({ subscription: opened, onChanged }: { subscription: Subscription; onChanged: () => void }) {
  const { tenantId } = opened;
  // Se lee aparte de la lista: tras un pago, la empresa puede salir del filtro con que se abrió.
  const current = useApi(() => unwrap(api.GET("/admin/subscriptions/{tenantId}", { params: { path: { tenantId } } })), [tenantId]);
  const subscription = current.data ?? opened;
  const [page, setPage] = useState(0);
  const payments = useApi(
    () => unwrap(api.GET("/admin/subscriptions/{tenantId}/payments", { params: { path: { tenantId }, query: { page, size: PAGE_SIZE } } })),
    [tenantId, page],
  );
  const plans = useApi(() => unwrap(api.GET("/admin/plans")), []);
  const [registering, setRegistering] = useState(false);
  const [voiding, setVoiding] = useState<SubscriptionPayment | undefined>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);

  function refresh(message: string | undefined) {
    setRegistering(false);
    setVoiding(undefined);
    setNotice(message);
    setPage(0);
    void payments.reload({ quiet: true });
    void current.reload();
    onChanged();
  }

  const lead = (
    <p className="lead">
      {subscription.tenantName} · {subscription.planName} · {describeValidity(subscription.validUntil)}
    </p>
  );

  if (registering && plans.data) {
    return (
      <>
        {lead}
        <PaymentForm
          subscription={subscription}
          plans={plans.data}
          onSaved={(payment) =>
            refresh(`Pago registrado: cubre del ${formatIssueDate(payment.coversFrom)} al ${formatIssueDate(payment.coversTo)}.`)
          }
          // Al volver se recarga: un envío que pareció fallar pudo quedar registrado.
          onCancel={() => refresh(undefined)}
        />
      </>
    );
  }

  return (
    <>
      {lead}
      {subscription.companiesUsed > 1 ? (
        <p className="field-hint">
          Los pagos son de la cuenta {subscription.accountEmail} y valen para sus {subscription.companiesUsed} empresas.
        </p>
      ) : null}
      {notice ? <Notice kind="success">{notice}</Notice> : null}
      <ErrorNotice error={payments.error ?? plans.error ?? current.error} />
      {voiding ? (
        <VoidForm
          tenantId={tenantId}
          payment={voiding}
          onVoided={(restored) =>
            refresh(
              restored
                ? "Pago anulado. La cuenta volvió al plan y la vigencia que tenía antes."
                : "Pago anulado. La suscripción se cambió después de ese pago y quedó como estaba: revísela en Editar.",
            )
          }
          onCancel={() => refresh(undefined)}
        />
      ) : (
        <div className="actions">
          <button
            type="button"
            className="btn btn-primary"
            // Con la suscripción sin actualizar propondría el plan que tenía antes.
            disabled={!plans.data || current.loading || current.error !== undefined}
            onClick={() => {
              setNotice(undefined);
              setRegistering(true);
            }}
          >
            Registrar pago
          </button>
        </div>
      )}
      {payments.loading && !payments.data ? <p>Cargando…</p> : null}
      {payments.data && payments.data.items.length === 0 ? <p className="empty">Aún no hay pagos registrados.</p> : null}
      {payments.data && payments.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Fecha</th>
                <th scope="col">Plan</th>
                <th scope="col" className="num">
                  Importe
                </th>
                <th scope="col">Forma</th>
                <th scope="col">Cubre</th>
                <th scope="col">Registrado por</th>
                <th scope="col">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {payments.data.items.map((payment) => (
                <tr key={payment.id} className={payment.voidedAt ? "muted" : undefined}>
                  <td>{formatIssueDate(payment.paidOn)}</td>
                  <td>
                    {payment.planName}
                    <div className="field-hint">{labelOf(PERIODS, payment.period)}</div>
                  </td>
                  <td className="num">${payment.amount}</td>
                  <td>
                    {labelOf(SUBSCRIPTION_PAYMENT_METHODS, payment.method)}
                    {payment.reference ? <div className="field-hint break">{payment.reference}</div> : null}
                    {payment.note ? <div className="field-hint break">{payment.note}</div> : null}
                  </td>
                  <td>
                    {formatIssueDate(payment.coversFrom)} al {formatIssueDate(payment.coversTo)}
                  </td>
                  <td className="break">
                    {payment.registeredBy}
                    <div className="field-hint">{formatInstant(payment.registeredAt)}</div>
                  </td>
                  <td className="break">
                    {payment.voidedAt ? (
                      <>
                        <span className="state state-danger">Anulado</span>
                        <div className="field-hint break">{payment.voidReason}</div>
                        <div className="field-hint break">
                          {payment.voidedBy}, {formatInstant(payment.voidedAt)}
                        </div>
                      </>
                    ) : payment.voidable && !voiding ? (
                      <button
                        type="button"
                        className="btn-link"
                        aria-label={`Anular el pago del ${formatIssueDate(payment.paidOn)}`}
                        onClick={() => {
                          setNotice(undefined);
                          setVoiding(payment);
                        }}
                      >
                        Anular
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {payments.data ? <Pager page={page} size={PAGE_SIZE} total={payments.data.total} onPage={setPage} /> : null}
    </>
  );
}

function VoidForm({
  tenantId,
  payment,
  onVoided,
  onCancel,
}: {
  tenantId: string;
  payment: SubscriptionPayment;
  onVoided: (restored: boolean) => void;
  onCancel: () => void;
}) {
  const [reason, setReason] = useState("");
  const [missing, setMissing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<unknown>(undefined);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (saving) {
      return;
    }
    setMissing(reason.trim() === "");
    if (reason.trim() === "") {
      return;
    }
    setSaving(true);
    setError(undefined);
    try {
      const result = await unwrap(
        api.POST("/admin/subscriptions/{tenantId}/payments/{paymentId}/void", {
          params: { path: { tenantId, paymentId: payment.id } },
          body: { reason: reason.trim() },
        }),
      );
      onVoided(result.subscriptionRestored);
    }
    catch (problem) {
      setError(problem);
      setSaving(false);
    }
  }

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="wide">
        <Notice kind="warning">
          {`Anular el pago de $${payment.amount} del ${formatIssueDate(payment.paidOn)} devuelve la cuenta a como estaba antes. No se puede deshacer; el pago queda en el historial.`}
        </Notice>
      </div>
      <Field label="Motivo" className="wide" error={missing ? "Escriba por qué se anula." : undefined}>
        <input value={reason} onChange={(event) => setReason(event.target.value)} maxLength={300} required autoFocus />
      </Field>
      <div className="actions wide">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Anulando…" : "Anular pago"}
        </button>
        <button type="button" className="btn" onClick={onCancel} disabled={saving}>
          Cancelar
        </button>
      </div>
      <div className="wide">
        <ErrorNotice error={error} />
      </div>
    </form>
  );
}
