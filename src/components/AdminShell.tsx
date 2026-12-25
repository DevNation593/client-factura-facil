"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";

import { api, unwrap } from "@/api/client";
import { ErrorNotice, Notice } from "@/components/Notice";
import { signOut } from "@/lib/signOut";
import { useApi } from "@/lib/useApi";

import { Icon } from "./Icon";

/**
 * Marco del panel de administración de la plataforma: el mismo menú y la misma hoja que la
 * aplicación, con la marca del panel. Una cuenta con platformAdmin solo usa esto, no la aplicación; la API lo exige
 * igualmente en cada petición, esto solo evita enseñar un panel vacío a quien no lo es.
 */
export function AdminShell({ userName, children }: { userName: string | null; children: ReactNode }) {
  const me = useApi(() => unwrap(api.GET("/auth/me")), []);
  const pathname = usePathname();
  const [leaving, setLeaving] = useState(false);
  /** En el teléfono, si el menú está abierto. Al ir a otra pantalla se cierra. */
  const [open, setOpen] = useState(false);
  const [shownAt, setShownAt] = useState(pathname);
  if (shownAt !== pathname) {
    setShownAt(pathname);
    setOpen(false);
  }

  async function leave() {
    if (leaving) {
      return;
    }
    setLeaving(true);
    await signOut();
  }

  const allowed = me.data?.platformAdmin === true;

  return (
    <div className="shell">
      <aside className="rail" data-open={open}>
        <div className="rail-bar">
          <div className="rail-company">
            <span className="rail-monogram" aria-hidden="true">
              A
            </span>
            <strong>Facturación electrónica</strong>
            <span className="rail-admin">Administración</span>
          </div>
          <button type="button" className="rail-toggle" aria-expanded={open} aria-controls="menu-admin" onClick={() => setOpen(!open)}>
            <Icon name={open ? "close" : "menu"} />
            Menú
          </button>
        </div>
        <div className="rail-menu" id="menu-admin">
          <nav aria-label="Secciones del panel">
            <div className="rail-module" role="group" aria-labelledby="modulo-plataforma">
              <span className="rail-group" id="modulo-plataforma">
                Plataforma
              </span>
              <Link href="/admin" aria-current={pathname === "/admin" ? "page" : undefined}>
                <Icon name="building" />
                Suscripciones
              </Link>
              <Link href="/admin/plans" aria-current={pathname === "/admin/plans" ? "page" : undefined}>
                <Icon name="box" />
                Planes
              </Link>
            </div>
          </nav>
          <div className="rail-user">
            {userName ? <div className="rail-user-name">{userName}</div> : me.data ? <div className="rail-user-name">{me.data.email}</div> : null}
            <Link href="/admin/account" aria-current={pathname === "/admin/account" ? "page" : undefined}>
              <Icon name="user" />
              Mi cuenta
            </Link>
            <button type="button" onClick={() => void leave()} disabled={leaving}>
              Cerrar sesión
            </button>
          </div>
        </div>
      </aside>
      <main className="sheet">
        <div className="sheet-body">
          {me.loading && !me.data ? <p>Cargando…</p> : null}
          <ErrorNotice error={me.error} />
          {me.data && !allowed ? (
            <Notice kind="warning">
              Su cuenta no administra la plataforma. <Link href="/documents">Volver a la aplicación</Link>.
            </Notice>
          ) : null}
          {allowed ? children : null}
        </div>
      </main>
    </div>
  );
}
