"use client";

import { useState } from "react";

import { api, unwrap } from "@/api/client";
import { EmptyState } from "@/components/EmptyState";
import { Field } from "@/components/Field";
import { Modal } from "@/components/Modal";
import { NoTenant } from "@/components/NoTenant";
import { ErrorNotice, Notice } from "@/components/Notice";
import { Pager } from "@/components/Pager";
import { ProductForm, type Product } from "@/components/ProductForm";
import { formatUnitPrice } from "@/lib/decimal";
import { canWrite, useTenant } from "@/lib/tenantContext";
import { useApi } from "@/lib/useApi";
import { useDebounced } from "@/lib/useDebounced";

const PAGE_SIZE = 20;

/** Qué hace la ventana: registrar un producto nuevo o corregir uno de la lista. */
type Editing = { mode: "new" } | { mode: "edit"; product: Product };

/** Productos y servicios que se facturan, cada uno con su precio y su tarifa de IVA. */
export default function ProductosPage() {
  const { active } = useTenant();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const q = useDebounced(search.trim(), 300);
  const products = useApi(
    () => unwrap(api.GET("/products", { params: { query: { page, size: PAGE_SIZE, ...(q ? { q } : {}) } } })),
    [active?.id, q, page],
  );
  const rates = useApi(() => unwrap(api.GET("/catalogs/tax-rates")), []);
  const [editing, setEditing] = useState<Editing | undefined>(undefined);
  const [deletingId, setDeletingId] = useState<string | undefined>(undefined);
  const [error, setError] = useState<unknown>(undefined);
  const [notice, setNotice] = useState<string | undefined>(undefined);

  if (!active) {
    return <NoTenant />;
  }

  function openForm(next: Editing) {
    setEditing(next);
    setError(undefined);
    setNotice(undefined);
  }

  async function saved(product: Product) {
    setNotice(`Producto ${editing?.mode === "edit" ? "actualizado" : "registrado"}: ${product.name}.`);
    setEditing(undefined);
    await products.reload({ quiet: true });
  }

  async function remove(product: Product) {
    if (deletingId || !window.confirm(`¿Eliminar ${product.name}? Sus comprobantes anteriores se conservarán.`)) {
      return;
    }
    setDeletingId(product.id);
    setError(undefined);
    setNotice(undefined);
    try {
      await unwrap(api.DELETE("/products/{id}", { params: { path: { id: product.id } } }));
      setNotice(`Producto eliminado: ${product.name}.`);
      if (page > 0 && products.data?.items.length === 1) {
        setPage(page - 1);
      } else {
        await products.reload({ quiet: true });
      }
    }
    catch (problem) {
      setError(problem);
    }
    finally {
      setDeletingId(undefined);
    }
  }

  const rateLabel = (code: string) => rates.data?.find((rate) => rate.rateCode === code)?.description ?? code;

  return (
    <>
      <div className="sheet-head">
        <h1>Productos</h1>
        {canWrite(active) ? (
          <button type="button" className="btn btn-primary" onClick={() => openForm({ mode: "new" })}>
            Nuevo producto
          </button>
        ) : null}
      </div>
      {notice ? <Notice kind="success">{notice}</Notice> : null}
      <ErrorNotice error={error} />
      <form className="form" role="search" onSubmit={(event) => event.preventDefault()}>
        <Field label="Buscar producto" hint="Por nombre o por código.">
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
      <ErrorNotice error={products.error} />
      {products.data && products.data.items.length === 0 ? (
        <EmptyState icon="box">{q ? "Ningún producto coincide con la búsqueda." : "Aún no hay productos."}</EmptyState>
      ) : null}
      {products.data && products.data.items.length > 0 ? (
        <div className="table-scroll">
          <table className="ruled">
            <thead>
              <tr>
                <th scope="col">Código</th>
                <th scope="col">Nombre</th>
                <th scope="col" className="num">
                  Precio unitario
                </th>
                <th scope="col">IVA</th>
                {canWrite(active) ? <th scope="col">Acciones</th> : null}
              </tr>
            </thead>
            <tbody>
              {products.data.items.map((product) => (
                <tr key={product.id}>
                  <td>{product.sku}</td>
                  <td>{product.name}</td>
                  <td className="num">{formatUnitPrice(product.unitPrice)}</td>
                  <td>{rateLabel(product.ivaRateCode)}</td>
                  {canWrite(active) ? (
                    <td>
                      <div className="row-actions">
                        <button type="button" className="btn-link" onClick={() => openForm({ mode: "edit", product })} aria-label={`Editar a ${product.name}`}>
                          Editar
                        </button>
                        <button type="button" className="btn-link" onClick={() => void remove(product)} disabled={deletingId === product.id} aria-label={`Eliminar a ${product.name}`}>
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
      {products.data ? <Pager page={page} size={PAGE_SIZE} total={products.data.total} onPage={setPage} /> : null}

      <Modal title={editing?.mode === "edit" ? "Editar producto" : "Nuevo producto"} open={editing !== undefined} onClose={() => setEditing(undefined)}>
        <ErrorNotice error={rates.error} />
        <ProductForm
          product={editing?.mode === "edit" ? editing.product : undefined}
          rates={rates.data}
          onSaved={(product) => void saved(product)}
          onCancel={() => setEditing(undefined)}
        />
      </Modal>
    </>
  );
}
