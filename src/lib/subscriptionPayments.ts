import type { components } from "@/api/schema";

import { formatIssueDate } from "./dates";
import { isFreePrice, type Plan } from "./plans";

export type SubscriptionPayment = components["schemas"]["SubscriptionPayment"];
export type PaymentStatus = components["schemas"]["PaymentStatus"];
export type PaymentPeriod = components["schemas"]["PaymentPeriod"];
export type SubscriptionPaymentMethod = components["schemas"]["SubscriptionPaymentMethod"];

/** Cómo va el pago de una cuenta, con el tono de su marca; primero lo que pide atención. */
export const PAYMENT_STATUSES: { code: PaymentStatus; label: string; tone: "progress" | "success" | "warning" | "danger" }[] = [
  { code: "OVERDUE", label: "Vencida", tone: "danger" },
  { code: "DUE_SOON", label: "Por vencer", tone: "warning" },
  { code: "NO_DATE", label: "Sin fecha", tone: "warning" },
  { code: "CURRENT", label: "Al día", tone: "success" },
  { code: "FREE", label: "Gratis", tone: "progress" },
];

export function describePaymentStatus(code: string): { label: string; tone: string } {
  return PAYMENT_STATUSES.find((status) => status.code === code) ?? { label: code, tone: "progress" };
}

/** Hasta cuándo vale la cuenta: «Vigente hasta el 30/06/2027», «Venció el 01/12/2026» o «Sin vencimiento». */
export function describeValidity(validUntil: string | null, today: string = ecuadorToday()): string {
  if (validUntil === null) {
    return "Sin vencimiento";
  }
  return `${validUntil < today ? "Venció" : "Vigente hasta"} el ${formatIssueDate(validUntil)}`;
}

export const PERIODS: { code: PaymentPeriod; label: string }[] = [
  { code: "MONTHLY", label: "Un mes" },
  { code: "YEARLY", label: "Un año" },
];

export const SUBSCRIPTION_PAYMENT_METHODS: { code: SubscriptionPaymentMethod; label: string }[] = [
  { code: "TRANSFER", label: "Transferencia" },
  { code: "DEPOSIT", label: "Depósito" },
  { code: "CASH", label: "Efectivo" },
  { code: "CARD", label: "Tarjeta" },
  { code: "OTHER", label: "Otra" },
];

export function labelOf(options: readonly { code: string; label: string }[], code: string): string {
  return options.find((option) => option.code === code)?.label ?? code;
}

/** Lo que cuesta el plan en ese periodo; null si no se cobra así. */
export function priceFor(plan: Plan, period: PaymentPeriod): string | null {
  const price = period === "MONTHLY" ? plan.monthlyPrice : plan.yearlyPrice;
  return price === null || isFreePrice(price) ? null : price;
}

/** Los planes que se pueden cobrar a una cuenta: los de pago que se ofrecen, y el suyo aunque ya no se ofrezca. */
export function payablePlans(plans: readonly Plan[], current: string): Plan[] {
  return plans.filter(
    (plan) => (plan.offered || plan.code === current) && PERIODS.some((period) => priceFor(plan, period.code) !== null),
  );
}

const ecuadorDate = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "2-digit", day: "2-digit", timeZone: "America/Guayaquil" });

/** El día de hoy en Ecuador, AAAA-MM-DD. */
export function ecuadorToday(now: Date = new Date()): string {
  return ecuadorDate.format(now);
}
