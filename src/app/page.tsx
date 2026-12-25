import { redirect } from "next/navigation";

import { readConfig } from "@/server/config";
import { readOfferedPlans } from "@/server/plans";
import { readSession } from "@/server/sessionStore";

import { Landing } from "./Landing";

/** Sin sesión, la portada presenta la aplicación; con sesión, se va directo a las facturas. */
export default async function Home() {
  const config = readConfig();
  if ((await readSession(config)) !== null) {
    redirect("/documents/invoices");
  }
  return <Landing plans={await readOfferedPlans(config)} />;
}
