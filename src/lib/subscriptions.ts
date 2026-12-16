import type { components } from "@/api/schema";

export type Subscription = components["schemas"]["Subscription"];
export type Submodule = components["schemas"]["Submodule"];
export type SubscriptionPlan = components["schemas"]["SubscriptionPlan"];
export type SubscriptionStatus = components["schemas"]["SubscriptionStatus"];

/** Submódulos de comprobantes que se asignan a una empresa, en el orden en que se muestran. */
export const SUBMODULES: { code: Submodule; label: string }[] = [
  { code: "INVOICE", label: "Facturación" },
  { code: "DEBIT_NOTE", label: "Notas de débito" },
  { code: "CREDIT_NOTE", label: "Notas de crédito" },
  { code: "DELIVERY_GUIDE", label: "Guías de remisión" },
  { code: "PURCHASE_SETTLEMENT", label: "Liquidaciones de compras" },
  { code: "WITHHOLDING", label: "Retenciones" },
];

export const SUBMODULE_LABELS: Record<string, string> = Object.fromEntries(SUBMODULES.map((module) => [module.code, module.label]));

/** Los planes de la portada. */
export const PLANS: { code: SubscriptionPlan; label: string }[] = [
  { code: "FREE", label: "Gratis" },
  { code: "ENTREPRENEUR", label: "Emprendedor" },
  { code: "SME", label: "Pyme" },
  { code: "ENTERPRISE", label: "Empresa" },
];

export const PLAN_LABELS: Record<string, string> = Object.fromEntries(PLANS.map((plan) => [plan.code, plan.label]));

/** Lo usado del cupo del mes: «3 de 15», o «3 · sin límite» en el plan Empresa (cupo nulo). */
export function describeUsage(used: number, quota: number | null): string {
  return quota === null ? `${used} · sin límite` : `${used} de ${quota}`;
}

/** Si la cuenta ya llegó al cupo del mes: en producción la API no deja emitir otro. */
export function quotaReached(used: number, quota: number | null): boolean {
  return quota !== null && used >= quota;
}

/** Estados de una suscripción, con el tono de su marca (el mismo que el de los comprobantes). */
export const STATUSES: { code: SubscriptionStatus; label: string; tone: "progress" | "success" | "warning" | "danger" }[] = [
  { code: "TRIAL", label: "En prueba", tone: "progress" },
  { code: "ACTIVE", label: "Activa", tone: "success" },
  { code: "SUSPENDED", label: "Suspendida", tone: "warning" },
  { code: "CANCELLED", label: "Cancelada", tone: "danger" },
];

export function describeStatus(code: string): { label: string; tone: string } {
  return STATUSES.find((status) => status.code === code) ?? { label: code, tone: "progress" };
}

/** Los submódulos en el orden de la lista, sin repetir ni colar códigos desconocidos. */
export function orderedModules(modules: readonly string[]): Submodule[] {
  return SUBMODULES.filter((module) => modules.includes(module.code)).map((module) => module.code);
}

/** El submódulo de cada tipo de comprobante del SRI. */
export const MODULE_OF_DOCUMENT_TYPE: Record<string, Submodule> = {
  "01": "INVOICE",
  "03": "PURCHASE_SETTLEMENT",
  "04": "CREDIT_NOTE",
  "05": "DEBIT_NOTE",
  "06": "DELIVERY_GUIDE",
  "07": "WITHHOLDING",
};
