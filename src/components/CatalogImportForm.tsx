"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";

import { api, unwrap } from "@/api/client";
import { ApiError } from "@/api/problem";
import type { components } from "@/api/schema";
import { Field } from "@/components/Field";
import { ErrorNotice, Notice } from "@/components/Notice";
import { toBase64 } from "@/lib/base64";

export type CatalogImport = components["schemas"]["CatalogImport"];
type Preview = components["schemas"]["CatalogImportPreview"];
type Kind = components["schemas"]["CatalogImportKindPath"];
type Counts = Pick<CatalogImport, "created" | "updated" | "unchanged">;

/** Tamaño máximo del archivo que admite la API: en Base64 cabe en el megabyte del proxy. */
const MAX_BYTES = 700 * 1024;

const NAMES: Record<Kind, { one: string; many: string }> = {
  customers: { one: "cliente", many: "clientes" },
  products: { one: "producto", many: "productos" },
};

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

/** «12 creados, 3 actualizados y 40 sin cambios». */
export function importSummary({ created, updated, unchanged }: Counts): string {
  return `${plural(created, "creado", "creados")}, ${plural(updated, "actualizado", "actualizados")} y ${unchanged} sin cambios`;
}

function previewSummary({ rowCount, created, updated, unchanged }: Preview): string {
  return `${plural(rowCount, "fila", "filas")}: ${plural(created, "nueva", "nuevas")}, ${updated} se ${updated === 1 ? "actualizará" : "actualizarán"} y ${unchanged} sin cambios.`;
}

/** Sin respuesta, o con un fallo del servidor, la carga pudo terminar igual. */
const mayHaveLoaded = (error: unknown) => !(error instanceof ApiError) || error.status >= 500;

/** Por qué no se confirmó una carga y, si no se sabe cómo acabó, dónde mirarlo. */
export function ImportErrorNotice({ error }: { error: unknown }) {
  if (error === undefined) {
    return null;
  }
  return (
    <>
      <ErrorNotice error={error} />
      {mayHaveLoaded(error) ? (
        <Notice kind="warning">Es posible que la carga se haya guardado. Revise el archivo de nuevo o mire Catálogos &gt; Cargas.</Notice>
      ) : null}
    </>
  );
}

/**
 * Carga de un Excel en dos pasos: la API lo revisa sin guardar nada y, si no hay errores, se confirma
 * justo lo revisado. El contenido se lee al revisar y es el mismo que se confirma, aunque el archivo
 * cambie en el disco entretanto. Cerrar la ventana no detiene una carga ya confirmada: su resultado, o
 * su fallo (`onFailedAfterClose`), llega igual a la pantalla que la abrió.
 */
export function CatalogImportForm({
  kind,
  onImported,
  onFailedAfterClose,
  onCancel,
}: {
  kind: Kind;
  onImported: (result: CatalogImport) => void;
  onFailedAfterClose: (error: unknown) => void;
  onCancel: () => void;
}) {
  const [file, setFile] = useState<File | undefined>(undefined);
  const [reviewed, setReviewed] = useState<{ preview: Preview; content: string } | undefined>(undefined);
  const [busy, setBusy] = useState<"review" | "load" | undefined>(undefined);
  const [fileError, setFileError] = useState<string | undefined>(undefined);
  const [error, setError] = useState<unknown>(undefined);
  const [loadError, setLoadError] = useState<unknown>(undefined);
  const open = useRef(false);
  const { one, many } = NAMES[kind];

  useEffect(() => {
    open.current = true;
    return () => {
      open.current = false;
    };
  }, []);

  function choose(next: File | undefined) {
    setFile(next);
    setReviewed(undefined);
    setFileError(undefined);
    setError(undefined);
    setLoadError(undefined);
  }

  async function review() {
    if (!file || !/\.xlsx$/i.test(file.name)) {
      setFileError("Elija un archivo de Excel (.xlsx).");
      return;
    }
    if (file.size === 0) {
      setFileError("El archivo está vacío. Elija otro.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setFileError("El archivo pasa de 700 KB: divídalo en varios.");
      return;
    }
    setFileError(undefined);
    setError(undefined);
    setLoadError(undefined);
    setReviewed(undefined);
    setBusy("review");
    try {
      let content: string;
      try {
        content = await toBase64(file);
      }
      catch {
        // El navegador no deja leer un archivo que se guardó de nuevo después de elegirlo.
        setFileError("El archivo cambió desde que lo eligió. Elíjalo de nuevo.");
        return;
      }
      const preview = await unwrap(
        api.POST("/catalog-imports/{kind}/preview", { params: { path: { kind } }, body: { fileName: file.name, content } }),
      );
      setReviewed({ preview, content });
    }
    catch (problem) {
      setError(problem);
    }
    finally {
      setBusy(undefined);
    }
  }

  async function load(event: MouseEvent) {
    // El segundo clic de un doble clic en «Revisar» no confirma lo que nadie ha leído.
    if (busy || event.detail > 1 || !file || !reviewed?.preview.review) {
      return;
    }
    setBusy("load");
    setLoadError(undefined);
    try {
      const body = { fileName: file.name, content: reviewed.content, review: reviewed.preview.review };
      onImported(await unwrap(api.POST("/catalog-imports/{kind}", { params: { path: { kind } }, body })));
    }
    catch (problem) {
      if (!open.current) {
        onFailedAfterClose(problem);
        return;
      }
      setLoadError(problem);
      if (mayHaveLoaded(problem) || (problem instanceof ApiError && problem.errorCode === "CATALOG_IMPORT_STALE")) {
        setReviewed(undefined);
      }
    }
    finally {
      setBusy(undefined);
    }
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!busy) {
      void review();
    }
  }

  const preview = reviewed?.preview;
  const hasErrors = preview !== undefined && preview.errorCount > 0;
  const canLoad = preview !== undefined && !hasErrors && preview.created + preview.updated > 0;

  return (
    <>
      <ol className="steps">
        <li>
          <a href={`/api/backend/catalog-imports/templates/${kind}`} download>
            Descargar plantilla
          </a>
        </li>
        <li>Llénela sin cambiar los nombres de las columnas: hasta 1.000 {many} por archivo.</li>
        <li>Elija el archivo y revíselo. No se guarda nada hasta que confirme.</li>
      </ol>
      <form className="form" onSubmit={submit} noValidate>
        <Field label="Archivo de Excel (.xlsx)" className="wide" error={fileError}>
          <input
            type="file"
            accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            disabled={busy !== undefined}
            onClick={(event) => {
              // Sin esto, volver a elegir el mismo archivo ya corregido no avisa del cambio.
              event.currentTarget.value = "";
              choose(undefined);
            }}
            onChange={(event) => choose(event.target.files?.[0])}
            required
          />
        </Field>
        <div className="actions wide">
          {canLoad ? (
            <button key="load" type="button" className="btn btn-primary" onClick={(event) => void load(event)} disabled={busy !== undefined}>
              {busy === "load" ? "Cargando…" : "Confirmar carga"}
            </button>
          ) : (
            <button key="review" type="submit" className="btn btn-primary" disabled={busy !== undefined}>
              {busy === "review" ? "Revisando…" : "Revisar"}
            </button>
          )}
          <button type="button" className="btn" onClick={onCancel} disabled={busy === "load"}>
            Cancelar
          </button>
        </div>
      </form>
      <ErrorNotice error={error} />
      <ImportErrorNotice error={loadError} />
      {preview && !hasErrors ? (
        <Notice>{canLoad ? previewSummary(preview) : "Todo lo del archivo ya está registrado igual."}</Notice>
      ) : null}
      {preview && canLoad && preview.updated > 0 ? (
        <Notice kind="warning">
          {preview.updated === 1 ? `Se modificará 1 ${one} que ya existe.` : `Se modificarán ${preview.updated} ${many} que ya existen.`}
        </Notice>
      ) : null}
      {preview && hasErrors ? (
        <>
          <Notice kind="error">
            {preview.errorCount === 1 ? "Hay 1 error. No se guardó nada: corríjalo" : `Hay ${preview.errorCount} errores. No se guardó nada: corríjalos`} en
            el Excel y vuelva a elegir el archivo.
          </Notice>
          <div className="table-scroll">
            <table className="ruled">
              <thead>
                <tr>
                  <th scope="col" className="num">
                    Fila
                  </th>
                  <th scope="col">Columna</th>
                  <th scope="col">Problema</th>
                </tr>
              </thead>
              <tbody>
                {preview.errors.map(({ row, column, message }) => (
                  <tr key={`${row} ${column}`}>
                    <td className="num">{row}</td>
                    <td>{column}</td>
                    <td>{message}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {preview.errorCount > preview.errors.length ? (
            <p>
              {`Se muestran los primeros ${preview.errors.length} de ${preview.errorCount} errores.`}
            </p>
          ) : null}
        </>
      ) : null}
    </>
  );
}
