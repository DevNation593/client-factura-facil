import type { components } from "@/api/schema";

type PaymentMethod = components["schemas"]["PaymentMethod"];

/**
 * Formas de pago que ofrecen los editores, en este orden: tarjeta de débito (16), tarjeta de crédito
 * (19) y sin utilización del sistema financiero (01). El catálogo del SRI tiene más; aquí no se ofrecen.
 */
export const OFFERED_PAYMENT_METHODS = ["16", "19", "01"] as const;

/** La que viene elegida: la de una venta al contado. */
export const DEFAULT_PAYMENT_METHOD = "01";

/** Del catálogo, solo las formas de pago que se ofrecen, en su orden. */
export function offeredPaymentMethods(all: readonly PaymentMethod[]): PaymentMethod[] {
  return OFFERED_PAYMENT_METHODS.flatMap((code) => all.filter((method) => method.code === code));
}

/**
 * La forma de pago que vale: la elegida si se ofrece; si no (nada elegido, o un borrador antiguo con
 * otra), la de por defecto.
 */
export function chosenPaymentMethod(offered: readonly PaymentMethod[], chosen: string): string {
  if (offered.some((method) => method.code === chosen)) {
    return chosen;
  }
  return (offered.find((method) => method.code === DEFAULT_PAYMENT_METHOD) ?? offered[0])?.code ?? "";
}
