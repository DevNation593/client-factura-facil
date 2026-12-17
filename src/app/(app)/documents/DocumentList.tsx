"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

import { api, unwrap } from "@/api/client";
import type { components } from "@/api/schema";
import { EmptyState } from "@/components/EmptyState";
import { NewInvoice } from "@/components/InvoiceEditor";
import { Modal } from "@/components/Modal";
import { NoTenant } from "@/components/NoTenant";
import { ErrorNotice, Notice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { Skeleton } from "@/components/Skeleton";
import { StateBadge } from "@/components/StateBadge";
import { SubmoduleTabs } from "@/components/SubmoduleTabs";
import { formatIssueDate } from "@/lib/dates";
import { describeState } from "@/lib/documentStates";
import { documentSubmodule } from "@/lib/documentTypes";
import { includesDocumentType, MODULE_MISSING_MESSAGE, useCanIssue, useSubscription } from "@/lib/subscriptionContext";
import { canBill, useTenant } from "@/lib/tenantContext";
import { useApi } from "@/lib/useApi";
import { usePolling } from "@/lib/usePolling";

import { DocumentSummary } from "./DocumentSummary";

type DocumentTypeCode = components["schemas"]["DocumentTypeCode"];

const PAGE_SIZE = 20;

/**
 * Monitor de un tipo de comprobante: qué se emitió y en qué punto está cada uno ante el SRI. Con
 * `summary`, encima de la lista, el resumen de los últimos.
 */
export function DocumentList({ type, summary = false }: { type: DocumentTypeCode; summary?: boolean }) {
  const { active } = useTenant();
  const section = documentSubmodule(type);
  const [page, setPage] = useState(0);
  const router = useRouter();
  const params = useSearchParams();
  // La factura se escribe en una ventana sobre su lista: se abre con el botón, o al llegar con
  // ?factura=nueva o ?borrador=<id> (los enlaces a «nueva factura», los borradores y la vuelta tras iniciar sesión).
  const askedByUrl = type === "01" && (params.get("factura") === "nueva" || params.has("borrador"));
  const [invoiceOpen, setInvoiceOpen] = useState(false);
  // El rol y la suscripción de la empresa: sin el submódulo, o con la suscripción inactiva, no se ofrece emitir.
  const canIssue = useCanIssue(type);
  const subscription = useSubscription();
  const documents = useApi(
    () => unwrap(api.GET("/documents", { params: { query: { page, size: PAGE_SIZE, documentType: type } } })),
    [active?.id, page, type],
  );
  // Mientras algún comprobante siga avanzando, la lista se refresca sola.
  const inProgress = documents.data?.items.some((document) => !describeState(document.state).final) ?? false;
  usePolling(() => void documents.reload({ quiet: true }), inProgress);

  if (!active) {
    return <NoTenant />;
  }
  // La factura se escribe en una ventana (lo escrito queda como borrador); las notas, en su pantalla.
  const invoiceInModal = type === "01" && section.issue !== null && canIssue;
  // Que la suscripción no esté activa ya lo avisa el marco de la aplicación, sobre cada pantalla.
  const moduleMissing = section.issue !== null && canBill(active) && !includesDocumentType(subscription, type);
  const issueButton = !section.issue || !canIssue ? null : invoiceInModal ? (
    <button type="button" className="btn btn-primary" onClick={() => setInvoiceOpen(true)}>
      {section.issue.label}
    </button>
  ) : (
    <Link className="btn btn-primary" href={section.issue.href}>
      {section.issue.label}
    </Link>
  );
  return (
    <>
      <div className="sheet-head">
        <h1>{section.title}</h1>
        {issueButton}
      </div>
      <SubmoduleTabs type={type} />
      {section.issue ? null : <Notice>La plataforma todavía no emite {section.title.toLowerCase()}.</Notice>}
      {moduleMissing ? <Notice kind="warning">{MODULE_MISSING_MESSAGE}</Notice> : null}
      <ErrorNotice error={documents.error} />
      {/* Si falla la lista, su aviso ya lo dice: el resumen no repite otro igual. */}
      {summary && !documents.error ? <DocumentSummary type={type} /> : null}
      {documents.loading && !documents.data ? <Skeleton lines={6} /> : null}
      {documents.data && documents.data.items.length === 0 ? (
        <EmptyState
          icon="invoice"
          action={issueButton}
        >
          {section.empty}
        </EmptyState>
      ) : null}
      {documents.data && documents.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Número</th>
                <th scope="col">{section.counterpart}</th>
                <th scope="col">Fecha</th>
                <th scope="col" className="num">
                  Total
                </th>
                <th scope="col">Estado</th>
              </tr>
            </thead>
            <tbody>
              {documents.data.items.map((document) => (
                <tr key={document.id}>
                  <td className="code">
                    <Link href={`/documents/${document.id}`}>{document.number}</Link>
                  </td>
                  <td>{document.customerName}</td>
                  <td>{formatIssueDate(document.issueDate)}</td>
                  <td className="num">{document.total ?? "—"}</td>
                  <td>
                    <StateBadge state={document.state} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {documents.data ? <Pager page={page} size={PAGE_SIZE} total={documents.data.total} onPage={setPage} /> : null}
      {invoiceInModal ? (
        <Modal
          title="Nueva factura"
          wide
          open={invoiceOpen || askedByUrl}
          onClose={() => {
            // Lo escrito queda como borrador; la lista no cambia hasta que se emite.
            setInvoiceOpen(false);
            if (askedByUrl) {
              router.replace(section.href, { scroll: false });
            }
          }}
        >
          <NewInvoice embedded />
        </Modal>
      ) : null}
    </>
  );
}
