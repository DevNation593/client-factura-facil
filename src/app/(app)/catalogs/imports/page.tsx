"use client";

import { useState } from "react";

import { api, unwrap } from "@/api/client";
import { EmptyState } from "@/components/EmptyState";
import { NoTenant } from "@/components/NoTenant";
import { ErrorNotice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { Skeleton } from "@/components/Skeleton";
import { formatInstant } from "@/lib/dates";
import { useTenant } from "@/lib/tenantContext";
import { useApi } from "@/lib/useApi";

const PAGE_SIZE = 20;

const KIND_LABELS = { CUSTOMERS: "Clientes", PRODUCTS: "Productos" };

/** Historial de las cargas desde Excel: quién cargó qué archivo, cuándo y con qué resultado. */
export default function CargasPage() {
  const { active } = useTenant();
  const [page, setPage] = useState(0);
  const imports = useApi(() => unwrap(api.GET("/catalog-imports", { params: { query: { page, size: PAGE_SIZE } } })), [active?.id, page]);

  if (!active) {
    return <NoTenant />;
  }

  return (
    <>
      <div className="sheet-head">
        <h1>Cargas</h1>
      </div>
      <p className="lead">Los clientes y productos que se cargaron desde Excel, y quién lo hizo.</p>
      <ErrorNotice error={imports.error} />
      {imports.loading && !imports.data ? <Skeleton lines={6} /> : null}
      {imports.data?.items.length === 0 ? <EmptyState icon="upload">Aún no hay cargas desde Excel.</EmptyState> : null}
      {imports.data && imports.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Fecha</th>
                <th scope="col">Persona</th>
                <th scope="col">Tipo</th>
                <th scope="col">Archivo</th>
                <th scope="col" className="num">
                  Creados
                </th>
                <th scope="col" className="num">
                  Actualizados
                </th>
                <th scope="col" className="num">
                  Sin cambios
                </th>
              </tr>
            </thead>
            <tbody>
              {imports.data.items.map((item) => (
                <tr key={item.id}>
                  <td>{formatInstant(item.createdAt)}</td>
                  <td>{item.createdBy ?? "Sin correo"}</td>
                  <td>{KIND_LABELS[item.kind]}</td>
                  <td>{item.fileName}</td>
                  <td className="num">{item.created}</td>
                  <td className="num">{item.updated}</td>
                  <td className="num">{item.unchanged}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {imports.data ? <Pager page={page} size={PAGE_SIZE} total={imports.data.total} onPage={setPage} /> : null}
    </>
  );
}
