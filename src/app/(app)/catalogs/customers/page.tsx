"use client";

import { useState } from "react";

import { api, unwrap } from "@/api/client";
import { CatalogImportForm, ImportErrorNotice, importSummary, type CatalogImport } from "@/components/CatalogImportForm";
import { CustomerForm, type Customer } from "@/components/CustomerForm";
import { EmptyState } from "@/components/EmptyState";
import { Field } from "@/components/Field";
import { Modal } from "@/components/Modal";
import { NoTenant } from "@/components/NoTenant";
import { ErrorNotice, Notice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { canBill, useTenant } from "@/lib/tenantContext";
import { useApi } from "@/lib/useApi";
import { useDebounced } from "@/lib/useDebounced";

const PAGE_SIZE = 20;

/** Qué hace la ventana: registrar un cliente nuevo o corregir uno de la lista. */
type Editing = { mode: "new" } | { mode: "edit"; customer: Customer };

/** Clientes de la empresa: a quién se le factura. */
export default function ClientesPage() {
  const { active } = useTenant();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  /** Cargas terminadas: cada una vuelve a pedir la lista. */
  const [loads, setLoads] = useState(0);
  const q = useDebounced(search.trim(), 300);
  const customers = useApi(
    () => unwrap(api.GET("/customers", { params: { query: { page, size: PAGE_SIZE, ...(q ? { q } : {}) } } })),
    [active?.id, q, page, loads],
  );
  const [editing, setEditing] = useState<Editing | undefined>(undefined);
  /** La ventana de carga abierta, si la hay: cada vez que se abre es otra. */
  const [importing, setImporting] = useState<object | undefined>(undefined);
  const [importError, setImportError] = useState<unknown>(undefined);
  const [deletingId, setDeletingId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<unknown>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);

  if (!active) {
    return <NoTenant />;
  }

  function openForm(next: Editing) {
    setEditing(next);
    setError(undefined);
    setImportError(undefined);
    setNotice(undefined);
  }

  async function saved(customer: Customer) {
    setNotice(`Cliente ${editing?.mode === "edit" ? "actualizado" : "registrado"}: ${customer.name}.`);
    setEditing(undefined);
    await customers.reload({ quiet: true });
  }

  function openImport() {
    setImporting({});
    setError(undefined);
    setImportError(undefined);
    setNotice(undefined);
  }

  function imported(from: object, result: CatalogImport) {
    // Si esa ventana ya se cerró, puede haber otra abierta: no es la suya.
    setImporting((current) => (current === from ? undefined : current));
    setNotice(`Carga terminada: ${importSummary(result)}.`);
    setPage(0);
    setLoads((count) => count + 1);
  }

  async function remove(customer: Customer) {
    if (deletingId || !window.confirm(`¿Eliminar a ${customer.name}? Sus comprobantes anteriores se conservarán.`)) {
      return;
    }
    setDeletingId(customer.id);
    setError(undefined);
    setNotice(undefined);
    try {
      await unwrap(api.DELETE("/customers/{id}", { params: { path: { id: customer.id } } }));
      setNotice(`Cliente eliminado: ${customer.name}.`);
      if (page > 0 && customers.data?.items.length === 1) {
        setPage(page - 1);
      } else {
        await customers.reload({ quiet: true });
      }
    }
    catch (problem) {
      setError(problem);
    }
    finally {
      setDeletingId(undefined);
    }
  }

  return (
    <>
      <div className="sheet-head">
        <h1>Clientes</h1>
        {canBill(active) ? (
          <div className="actions">
            <button type="button" className="btn" onClick={openImport}>
              Cargar desde Excel
            </button>
            <button type="button" className="btn btn-primary" onClick={() => openForm({ mode: "new" })}>
              Nuevo cliente
            </button>
          </div>
        ) : null}
      </div>
      {notice ? <Notice kind="success">{notice}</Notice> : null}
      <ErrorNotice error={error} />
      <ImportErrorNotice error={importError} />
      <form className="form" role="search" onSubmit={(event) => event.preventDefault()}>
        <Field label="Buscar cliente" hint="Por nombre o por el comienzo de la identificación.">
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
      </form>
      <ErrorNotice error={customers.error} />
      {customers.data && customers.data.items.length === 0 ? (
        <EmptyState icon="users">
          {q ? "Ningún cliente coincide con la búsqueda." : canBill(active) ? "Aún no hay clientes. Registre el primero con «Nuevo cliente» o cárguelos con «Cargar desde Excel»." : "Aún no hay clientes."}
        </EmptyState>
      ) : null}
      {customers.data && customers.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Identificación</th>
                <th scope="col">Nombre</th>
                <th scope="col">Correo</th>
                {canBill(active) ? <th scope="col">Acciones</th> : null}
              </tr>
            </thead>
            <tbody>
              {customers.data.items.map((customer) => (
                <tr key={customer.id}>
                  <td className="code">{customer.idNumber}</td>
                  <td>{customer.name}</td>
                  <td>{customer.email ?? "Sin correo"}</td>
                  {canBill(active) ? (
                    <td>
                      <div className="row-actions">
                        <button type="button" className="btn-link" onClick={() => openForm({ mode: "edit", customer })} aria-label={`Editar a ${customer.name}`}>
                          Editar
                        </button>
                        <button type="button" className="btn-link" onClick={() => void remove(customer)} disabled={deletingId === customer.id} aria-label={`Eliminar a ${customer.name}`}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  ) : null}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {customers.data ? <Pager page={page} size={PAGE_SIZE} total={customers.data.total} onPage={setPage} /> : null}

      <Modal title={editing?.mode === "edit" ? "Editar cliente" : "Nuevo cliente"} open={editing !== undefined} onClose={() => setEditing(undefined)}>
        <CustomerForm
          customer={editing?.mode === "edit" ? editing.customer : undefined}
          onSaved={(customer) => void saved(customer)}
          onCancel={() => setEditing(undefined)}
        />
      </Modal>
      <Modal title="Cargar clientes desde Excel" open={importing !== undefined} onClose={() => setImporting(undefined)} wide>
        {importing ? (
          <CatalogImportForm
            kind="customers"
            onImported={(result) => imported(importing, result)}
            onFailedAfterClose={setImportError}
            onCancel={() => setImporting(undefined)}
          />
        ) : null}
      </Modal>
    </>
  );
}
