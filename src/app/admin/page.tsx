"use client";

import { useState } from "react";

import { api, unwrap } from "@/api/client";
import { Field } from "@/components/Field";
import { Modal } from "@/components/Modal";
import { ErrorNotice, Notice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { formatIssueDate } from "@/lib/dates";
import {
  describeStatus,
  orderedModules,
  PLAN_LABELS,
  STATUSES,
  SUBMODULE_LABELS,
  type Subscription,
  type SubscriptionStatus,
} from "@/lib/subscriptions";
import { useApi } from "@/lib/useApi";
import { useDebounced } from "@/lib/useDebounced";

import { SubscriptionForm } from "./SubscriptionForm";

const PAGE_SIZE = 20;

/** Panel de la plataforma: la suscripción de cada empresa y los submódulos que tiene habilitados. */
export default function SuscripcionesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<SubscriptionStatus | "">("");
  const [page, setPage] = useState(0);
  const q = useDebounced(search.trim(), 300);
  const subscriptions = useApi(
    () =>
      unwrap(
        api.GET("/admin/subscriptions", {
          params: { query: { page, size: PAGE_SIZE, ...(q ? { q } : {}), ...(status ? { status } : {}) } },
        }),
      ),
    [q, status, page],
  );
  const [editing, setEditing] = useState<Subscription | undefined>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);

  async function saved(subscription: Subscription) {
    setEditing(undefined);
    setNotice(`Suscripción actualizada: ${subscription.tenantName}.`);
    await subscriptions.reload({ quiet: true });
  }

  return (
    <>
      <div className="sheet-head">
        <h1>Suscripciones</h1>
        {subscriptions.data ? <span className="lead">{subscriptions.data.total} empresas</span> : null}
      </div>
      <p className="lead">El plan, el estado y la vigencia de cada empresa, y los comprobantes que puede emitir.</p>
      {notice ? <Notice kind="success">{notice}</Notice> : null}
      <form className="form" role="search" onSubmit={(event) => event.preventDefault()}>
        <Field label="Buscar empresa" hint="Por nombre, RUC o correo del propietario.">
          <input
            type="search"
            value={search}
            maxLength={100}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(0);
            }}
          />
        </Field>
        <Field label="Estado">
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as SubscriptionStatus | "");
              setPage(0);
            }}
          >
            <option value="">Todos</option>
            {STATUSES.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </Field>
      </form>
      <ErrorNotice error={subscriptions.error} />
      {subscriptions.loading && !subscriptions.data ? <p>Cargando…</p> : null}
      {subscriptions.data && subscriptions.data.items.length === 0 ? (
        <p className="empty">{q || status ? "Ninguna empresa coincide con la búsqueda." : "Aún no hay empresas registradas."}</p>
      ) : null}
      {subscriptions.data && subscriptions.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Empresa</th>
                <th scope="col">Plan</th>
                <th scope="col">Estado</th>
                <th scope="col">Vigente hasta</th>
                <th scope="col" className="num">
                  Uso
                </th>
                <th scope="col">Submódulos</th>
                <th scope="col">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.data.items.map((subscription) => {
                const state = describeStatus(subscription.status);
                const modules = orderedModules(subscription.modules);
                return (
                  <tr key={subscription.tenantId}>
                    <td className="break">
                      <strong>{subscription.tenantName}</strong>
                      {subscription.ruc ? <div className="field-hint code">RUC {subscription.ruc}</div> : null}
                      {subscription.ownerEmail ? <div className="field-hint">{subscription.ownerEmail}</div> : null}
                    </td>
                    <td>{PLAN_LABELS[subscription.plan] ?? subscription.plan}</td>
                    <td>
                      <span className={`state state-${state.tone}`}>{state.label}</span>
                    </td>
                    <td>{subscription.validUntil ? formatIssueDate(subscription.validUntil) : "Sin vencimiento"}</td>
                    <td className="num">
                      {subscription.documentsUsed} / {subscription.documentsQuota}
                    </td>
                    <td>
                      {modules.length === 0
                        ? <span className="field-hint">Ninguno</span>
                        : modules.map((code) => (
                            <span key={code} className="pill">
                              {SUBMODULE_LABELS[code]}
                            </span>
                          ))}
                    </td>
                    <td>
                      <button type="button" className="btn-link" onClick={() => setEditing(subscription)} aria-label={`Editar la suscripción de ${subscription.tenantName}`}>
                        Editar
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : null}
      {subscriptions.data ? <Pager page={page} size={PAGE_SIZE} total={subscriptions.data.total} onPage={setPage} /> : null}

      <Modal title="Editar suscripción" open={editing !== undefined} onClose={() => setEditing(undefined)}>
        {editing ? <SubscriptionForm subscription={editing} onSaved={(subscription) => void saved(subscription)} onCancel={() => setEditing(undefined)} /> : null}
      </Modal>
    </>
  );
}
