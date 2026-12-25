import type { PublicPlan } from "@/lib/plans";

import type { ServerConfig } from "./config";
import { logEvent } from "./log";

/** Segundos que la portada reutiliza los planes leídos: un cambio del panel tarda a lo sumo eso en verse. */
const REUSE_SECONDS = 60;

/** La portada no espera más por los precios: es mejor mostrarla sin ellos. */
const TIMEOUT_MS = 3_000;

/** Los planes que se ofrecen, o null si la API no responde: la portada sale igual, sin precios. */
export async function readOfferedPlans(config: ServerConfig): Promise<PublicPlan[] | null> {
  try {
    const response = await fetch(new URL("/api/v1/plans", config.apiBaseUrl), {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REUSE_SECONDS },
    });
    if (!response.ok) {
      logEvent("warn", "plans.unavailable", { status: response.status });
      return null;
    }
    const body: unknown = await response.json();
    return Array.isArray(body) && body.length > 0 ? (body as PublicPlan[]) : null;
  }
  catch (error) {
    logEvent("warn", "plans.unavailable", { reason: error instanceof Error ? error.name : "error" });
    return null;
  }
}
