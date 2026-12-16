import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/AdminShell";
import { signInPath } from "@/lib/sessionNavigation";
import { readConfig } from "@/server/config";
import { readSession } from "@/server/sessionStore";

export const dynamic = "force-dynamic";

/** El panel de administración exige sesión, como la aplicación; que la cuenta lo administre lo dice la API. */
export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await readSession(readConfig());
  if (session === null) {
    redirect(signInPath((await headers()).get("x-return-to")));
  }
  return <AdminShell userName={session.name ?? null}>{children}</AdminShell>;
}
