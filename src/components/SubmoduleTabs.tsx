"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import type { components } from "@/api/schema";
import { documentSubmodule, submoduleTabs } from "@/lib/documentTypes";
import { useCanIssue } from "@/lib/subscriptionContext";

type DocumentTypeCode = components["schemas"]["DocumentTypeCode"];

/**
 * Pestañas de un submódulo de comprobantes (Emitidas, Borradores, Nueva…), con la pantalla actual
 * marcada. Nada si solo queda la de lo emitido: un auditor, un tipo que la plataforma no emite o uno
 * que la suscripción de la empresa no deja emitir.
 */
export function SubmoduleTabs({ type }: { type: DocumentTypeCode }) {
  const canIssue = useCanIssue(type);
  const pathname = usePathname();
  const submodule = documentSubmodule(type);
  const tabs = submoduleTabs(submodule, canIssue);
  if (tabs.length < 2) {
    return null;
  }
  return (
    <nav className="tabs" aria-label={submodule.title}>
      {tabs.map((tab) => (
        <Link key={tab.href} href={tab.href} aria-current={pathname === tab.href ? "page" : undefined}>
          {tab.label}
        </Link>
      ))}
    </nav>
  );
}
