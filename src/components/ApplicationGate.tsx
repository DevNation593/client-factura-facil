"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

import { api, unwrap } from "@/api/client";
import { useApi } from "@/lib/useApi";

/**
 * La aplicación es para las cuentas que emiten; las que administran la plataforma usan solo el
 * panel. Espera a saber cuál es antes de pintar nada, para no enseñar la aplicación a quien va al
 * panel. Es comodidad, no seguridad: los permisos los decide la API, y por eso, si no se puede leer
 * la cuenta, la aplicación se muestra igual.
 */
export function ApplicationGate({ children }: { children: ReactNode }) {
  const me = useApi(() => unwrap(api.GET("/auth/me")), []);
  const router = useRouter();
  const admin = me.data?.platformAdmin === true;

  useEffect(() => {
    if (admin) {
      router.replace("/admin");
    }
  }, [admin, router]);

  if (me.loading || admin) {
    return <p role="status">Cargando…</p>;
  }
  return children;
}
