import { sessionNavigation } from "@/lib/sessionNavigation";

/**
 * Cierra la sesión (en la API y en las cookies) y después vuelve a la pantalla de ingreso con una
 * navegación completa, para que no quede nada de la sesión cargado en la página.
 */
export async function signOut(): Promise<void> {
  let destination = "/sign-in";
  try {
    const response = await fetch("/auth/logout", { method: "POST", headers: { "X-Requested-With": "einvoice-web" } });
    if (response.ok) {
      const body: unknown = await response.json();
      if (body !== null && typeof body === "object" && typeof (body as { redirectTo?: unknown }).redirectTo === "string") {
        destination = (body as { redirectTo: string }).redirectTo;
      }
    }
  }
  catch {
    // Sin respuesta: se sale igualmente a la pantalla de ingreso.
  }
  sessionNavigation.leave(destination);
}
