import type { components } from "@/api/schema";

import { compare, mul, parse } from "./decimal";

export type Plan = components["schemas"]["Plan"];
export type PublicPlan = components["schemas"]["PublicPlan"];

/** El plan de las cuentas nuevas: siempre se ofrece y no lleva precio. */
export const FREE_PLAN = "FREE";

/** Un precio del plan como se anuncia: «$4», «$12.50». Llega con dos decimales. */
export function planPrice(price: string): string {
  return `$${price.replace(/\.00$/, "")}`;
}

export function isFreePrice(price: string): boolean {
  return /^0+(\.0+)?$/.test(price);
}

/** El cupo del plan: «80 comprobantes al mes». */
export function planQuota(quota: number | null): string {
  if (quota === null) {
    return "Comprobantes sin límite";
  }
  return quota === 1 ? "1 comprobante al mes" : `${quota} comprobantes al mes`;
}

/** Si pagar el año cuesta diez meses en todos los planes de pago, como para anunciarlo de una vez. */
export function yearSavesTwoMonths(plans: readonly PublicPlan[]): boolean {
  const paid = plans.filter((plan) => !isFreePrice(plan.monthlyPrice));
  return (
    paid.length > 0 &&
    paid.every((plan) => {
      const month = parse(plan.monthlyPrice, 2);
      const year = plan.yearlyPrice === null ? null : parse(plan.yearlyPrice, 2);
      return month !== null && year !== null && compare(mul(month, { units: BigInt(10), scale: 0 }), year) === 0;
    })
  );
}

/** Cuántas cuentas tienen el plan: «1 cuenta», «3 cuentas». */
export function accountsLabel(accounts: number): string {
  return accounts === 1 ? "1 cuenta" : `${accounts} cuentas`;
}
