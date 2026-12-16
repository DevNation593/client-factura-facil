"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Ventana modal sobre la página, con el `<dialog>` del navegador: atrapa el foco, se cierra con
 * Escape y devuelve el foco a lo que la abrió. Solo existe mientras está abierta, así que lo que
 * tenga dentro empieza de cero cada vez. Se pinta al final del documento: así puede abrirse desde
 * dentro de un formulario (la factura) sin quedar un formulario dentro de otro.
 */
export function Modal({
  title,
  open,
  onClose,
  wide = false,
  children,
}: {
  title: string;
  open: boolean;
  onClose: () => void;
  wide?: boolean;
  children: ReactNode;
}) {
  if (!open) {
    return null;
  }
  return (
    <OpenModal title={title} onClose={onClose} wide={wide}>
      {children}
    </OpenModal>
  );
}

function OpenModal({ title, onClose, wide, children }: { title: string; onClose: () => void; wide: boolean; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const element = dialog.current;
    if (!element) {
      return;
    }
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    // Los entornos sin showModal (las pruebas) la muestran abierta sin más.
    if (typeof element.showModal === "function") {
      if (!element.open) {
        element.showModal();
      }
    }
    else {
      element.setAttribute("open", "");
    }
    return () => {
      if (typeof element.close === "function" && element.open) {
        element.close();
      }
      opener?.focus();
    };
  }, []);

  return createPortal(
    <dialog
      ref={dialog}
      className={wide ? "modal modal-wide" : "modal"}
      aria-labelledby={titleId}
      aria-modal="true"
      onCancel={(event) => {
        // Escape: la cierra React, para que la ventana y el estado no se separen. React hace subir el
        // evento por el árbol de componentes: una ventana abierta desde otra no debe cerrar las dos.
        event.preventDefault();
        event.stopPropagation();
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-head">
        <h2 id={titleId}>
          {title}
        </h2>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Cerrar">
          ×
        </button>
      </div>
      <div className="modal-body">{children}</div>
    </dialog>,
    document.body,
  );
}
