"use client";

import { useState } from "react";

import { api, unwrap } from "@/api/client";
import { Modal } from "@/components/Modal";
import { ErrorNotice, Notice } from "@/components/Notice";
import { planPrice, type Plan } from "@/lib/plans";
import { useApi } from "@/lib/useApi";

import { PlanForm } from "./PlanForm";

/** Los planes de la plataforma: los que muestra la portada y los que ya no se ofrecen. */
export default function PlanesPage() {
  const plans = useApi(() => unwrap(api.GET("/admin/plans")), []);
  /** El plan que se cambia, o "new" al crear uno. */
  const [editing, setEditing] = useState<Plan | "new" | undefined>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);

  async function saved(plan: Plan) {
    setNotice(editing === "new" ? `Plan creado: ${plan.name}.` : `Plan actualizado: ${plan.name}.`);
    setEditing(undefined);
    await plans.reload({ quiet: true });
  }

  const nextPosition = Math.min(999, Math.max(0, ...(plans.data ?? []).map((plan) => plan.position)) + 1);

  return (
    <>
      <div className="sheet-head">
        <h1>Planes</h1>
        <button type="button" className="btn btn-primary" onClick={() => setEditing("new")} disabled={!plans.data}>
          Nuevo plan
        </button>
      </div>
      <p className="lead">
        Los que se ofrecen salen en la portada; un cambio puede tardar un minuto en verse. Un plan no se borra: deje de
        ofrecerlo, y quien ya lo tiene lo conserva.
      </p>
      {notice ? <Notice kind="success">{notice}</Notice> : null}
      <ErrorNotice error={plans.error} />
      {plans.loading && !plans.data ? <p>Cargando…</p> : null}
      {plans.data ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Plan</th>
                <th scope="col" className="num">
                  Al mes
                </th>
                <th scope="col" className="num">
                  Al año
                </th>
                <th scope="col" className="num">
                  Comprobantes al mes
                </th>
                <th scope="col" className="num">
                  Cuentas
                </th>
                <th scope="col">Estado</th>
                <th scope="col">
                  <span className="sr-only">Acciones</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {plans.data.map((plan) => (
                <tr key={plan.code}>
                  <td className="break">
                    <strong>{plan.name}</strong>
                    {plan.featured ? <span className="pill">Recomendado</span> : null}
                    {plan.description ? <div className="field-hint">{plan.description}</div> : null}
                  </td>
                  <td className="num">{planPrice(plan.monthlyPrice)}</td>
                  <td className="num">{plan.yearlyPrice === null ? "—" : planPrice(plan.yearlyPrice)}</td>
                  <td className="num">{plan.documentsQuota ?? "Sin límite"}</td>
                  <td className="num">{plan.accounts}</td>
                  <td>
                    <span className={`state state-${plan.offered ? "success" : "warning"}`}>{plan.offered ? "Se ofrece" : "No se ofrece"}</span>
                  </td>
                  <td>
                    <button type="button" className="btn-link" onClick={() => setEditing(plan)} aria-label={`Editar el plan ${plan.name}`}>
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}

      <Modal title={editing === "new" ? "Nuevo plan" : "Editar plan"} open={editing !== undefined} onClose={() => setEditing(undefined)}>
        {editing === undefined ? null : (
          <PlanForm
            plan={editing === "new" ? undefined : editing}
            nextPosition={nextPosition}
            onSaved={(plan) => void saved(plan)}
            onCancel={() => setEditing(undefined)}
          />
        )}
      </Modal>
    </>
  );
}
