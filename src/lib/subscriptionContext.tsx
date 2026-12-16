"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { api, unwrap } from "@/api/client";
import type { components } from "@/api/schema";

import { MODULE_OF_DOCUMENT_TYPE } from "./subscriptions";
import { canBill, useTenant } from "./tenantContext";

export type TenantSubscription = components["schemas"]["TenantSubscription"];

/**
 * Suscripción de la empresa activa, o null mientras no se conoce (cargando, sin empresa o si la API
 * no respondió). Sin conocerla la pantalla no esconde nada: quien decide si se emite es la API.
 */
const SubscriptionContext = createContext<TenantSubscription | null>(null);

type Settled = { tenantId: string; subscription: TenantSubscription | null };

/**
 * Carga la suscripción de la empresa activa y la vuelve a cargar al cambiar de empresa, al pasar a otra
 * pantalla y al volver a la pestaña: el consumo del mes cambia mientras se emite (y se renueva al empezar
 * el mes), y el aviso de cupo tiene que reflejarlo. Mientras se vuelve a cargar se sigue mostrando la que
 * se tenía, y si esa nueva lectura falla, también.
 */
export function SubscriptionProvider({ children }: { children: ReactNode }) {
  const { active } = useTenant();
  const tenantId = active?.id ?? null;
  const pathname = usePathname();
  const [settled, setSettled] = useState<Settled | null>(null);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    function revalidate() {
      if (document.visibilityState === "visible") {
        setRevision((current) => current + 1);
      }
    }
    window.addEventListener("focus", revalidate);
    document.addEventListener("visibilitychange", revalidate);
    return () => {
      window.removeEventListener("focus", revalidate);
      document.removeEventListener("visibilitychange", revalidate);
    };
  }, []);

  useEffect(() => {
    if (tenantId === null) {
      return;
    }
    let live = true;
    unwrap(api.GET("/tenants/current/subscription")).then(
      (subscription) => {
        if (live) {
          setSettled({ tenantId, subscription });
        }
      },
      () => {
        if (live) {
          setSettled((previous) => (previous !== null && previous.tenantId === tenantId ? previous : { tenantId, subscription: null }));
        }
      },
    );
    return () => {
      live = false;
    };
  }, [tenantId, pathname, revision]);

  const subscription = settled !== null && settled.tenantId === tenantId ? settled.subscription : null;
  return <SubscriptionContext.Provider value={subscription}>{children}</SubscriptionContext.Provider>;
}

/** Para pruebas y casos en que la suscripción ya se conoce. */
export function FixedSubscriptionProvider({ value, children }: { value: TenantSubscription | null; children: ReactNode }) {
  return <SubscriptionContext.Provider value={value}>{children}</SubscriptionContext.Provider>;
}

export function useSubscription(): TenantSubscription | null {
  return useContext(SubscriptionContext);
}

/** Si la suscripción incluye el submódulo de ese tipo de comprobante; sin conocerla, sí. */
export function includesDocumentType(subscription: TenantSubscription | null, type: string): boolean {
  const submodule = MODULE_OF_DOCUMENT_TYPE[type];
  return subscription === null || submodule === undefined || subscription.modules.includes(submodule);
}

/** Si la suscripción deja emitir hoy ese tipo de comprobante; sin conocerla, sí. */
export function subscriptionAllows(subscription: TenantSubscription | null, type: string): boolean {
  return includesDocumentType(subscription, type) && (subscription === null || subscription.active);
}

/** Si quien usa la pantalla puede emitir ese tipo de comprobante: su rol y la suscripción de la empresa. */
export function useCanIssue(type: string): boolean {
  const { active } = useTenant();
  const subscription = useSubscription();
  return canBill(active) && subscriptionAllows(subscription, type);
}

/** Por qué la suscripción no deja emitir ese tipo de comprobante, o null si lo deja (o no se conoce). */
export function issueBlockedReason(subscription: TenantSubscription | null, type: string): string | null {
  if (!includesDocumentType(subscription, type)) {
    return MODULE_MISSING_MESSAGE;
  }
  if (subscription !== null && !subscription.active) {
    return "Mientras la suscripción de su cuenta no esté activa no se pueden emitir comprobantes.";
  }
  return null;
}

export const MODULE_MISSING_MESSAGE =
  "La suscripción de esta empresa no incluye este tipo de comprobante. Para habilitarlo, comuníquese con su proveedor.";

export const INACTIVE_MESSAGE =
  "La suscripción de su cuenta no está activa: puede consultar sus comprobantes, pero no emitir nuevos. Para reactivarla, comuníquese con su proveedor.";

/** Aviso cuando la cuenta llegó al cupo del mes (con el cupo, porque depende del plan). */
export function quotaReachedMessage(quota: number): string {
  return `Este mes ya se autorizaron los ${quota} comprobantes de su plan: no puede emitir más en producción hasta el mes siguiente o hasta subir de plan. En el ambiente de pruebas puede seguir emitiendo.`;
}
