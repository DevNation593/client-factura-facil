import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import type { PublicPlan } from "@/lib/plans";

import { Landing } from "./Landing";

const plan = (code: string, name: string, monthlyPrice: string, yearlyPrice: string | null, documentsQuota: number | null): PublicPlan => ({
  code,
  name,
  description: `Para ${name}.`,
  monthlyPrice,
  yearlyPrice,
  documentsQuota,
  featured: code === "SME",
});

const PLANS = [
  plan("FREE", "Gratis", "0.00", null, 15),
  plan("ENTREPRENEUR", "Emprendedor", "4.00", "40.00", 80),
  plan("SME", "Pyme", "9.00", "90.00", 250),
  plan("ENTERPRISE", "Empresa", "19.00", "190.00", null),
];

describe("Portada", () => {
  it("leads to creating an account and to signing in", () => {
    render(<Landing plans={PLANS} />);

    for (const link of screen.getAllByRole("link", { name: "Crear cuenta" })) {
      expect(link).toHaveAttribute("href", "/sign-up");
    }
    for (const link of screen.getAllByRole("link", { name: "Ingresar" })) {
      expect(link).toHaveAttribute("href", "/sign-in");
    }
  });

  it("walks through what happens after issuing, in order", () => {
    render(<Landing plans={PLANS} />);

    const steps = within(screen.getByRole("region", { name: "Qué pasa después de emitir" })).getAllByRole("listitem");
    expect(steps.map((step) => within(step).getByRole("heading").textContent)).toEqual([
      "Se numera",
      "Se firma",
      "Se envía al SRI",
      "Llega a su cliente",
      "Queda archivada",
    ]);
  });

  it("lists the plans it is given in their order, each leading to sign-up", () => {
    render(<Landing plans={PLANS} />);

    const plans = within(screen.getByRole("region", { name: "Planes" })).getAllByRole("listitem", { name: /^Plan / });
    expect(plans.map((plan) => within(plan).getByRole("heading").textContent)).toEqual([
      "Gratis",
      "Emprendedor",
      "Pyme",
      "Empresa",
    ]);
    for (const plan of plans) {
      expect(within(plan).getByText((_, element) => /^\$\d+ al mes$/.test(element?.textContent ?? "") && element?.tagName === "P")).toBeInTheDocument();
      expect(within(plan).getByRole("link")).toHaveAttribute("href", "/sign-up");
    }
  });

  it("follows the panel: new prices, quotas and plans without a yearly price", () => {
    render(<Landing plans={[plan("FREE", "Gratis", "0.00", null, 20), plan("PLAN_1", "Comercio", "12.50", null, 1000)]} />);

    expect(screen.getByText("Plan gratuito con 20 comprobantes al mes")).toBeInTheDocument();
    const custom = within(screen.getByRole("listitem", { name: "Plan Comercio" }));
    expect(custom.getByText("$12.50")).toBeInTheDocument();
    expect(custom.getByText("Pago mensual")).toBeInTheDocument();
    expect(custom.getByRole("link", { name: "Elegir Comercio" })).toHaveAttribute("href", "/sign-up");
    // Sin precio anual no hay dos meses de regalo que anunciar.
    expect(screen.queryByText(/dos meses van por nuestra cuenta/)).not.toBeInTheDocument();
  });

  it("still opens without prices when the plans could not be read", () => {
    render(<Landing plans={null} />);

    const plans = within(screen.getByRole("region", { name: "Planes" }));
    expect(plans.getByText(/No pudimos cargar los precios/)).toBeInTheDocument();
    expect(plans.queryByText(/\$/)).not.toBeInTheDocument();
    expect(plans.getByRole("link", { name: "crear su cuenta" })).toHaveAttribute("href", "/sign-up");
  });

  it("does not promise several companies: each account has one", () => {
    render(<Landing plans={PLANS} />);

    expect(screen.queryByText(/varias empresas|hasta \d+ empresas/i)).not.toBeInTheDocument();
    expect(screen.getByText(/Cada cuenta lleva una empresa/)).toBeInTheDocument();
  });

  it("answers the usual questions before signing up", () => {
    render(<Landing plans={PLANS} />);

    const faq = screen.getByRole("region", { name: "Preguntas frecuentes" });
    expect(within(faq).getByText("¿Necesito firma electrónica?")).toBeInTheDocument();
    expect(within(faq).getByText("¿Puedo probar antes de pagar?")).toBeInTheDocument();
  });

  it("shows a sample invoice with a 49-digit access key", () => {
    render(<Landing plans={PLANS} />);

    const sample = screen.getByRole("figure", { name: "Factura de muestra autorizada por el SRI" });
    expect(within(sample).getByText(/^\d{49}$/)).toBeInTheDocument();
  });
});
