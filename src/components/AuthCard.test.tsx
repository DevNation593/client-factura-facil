import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { AuthCard } from "./AuthCard";

describe("AuthCard", () => {
  it("lets the user go back to the landing page", () => {
    render(
      <AuthCard title="Ingresar">
        <p>formulario</p>
      </AuthCard>,
    );

    expect(screen.getByRole("link", { name: "← Volver a la página de inicio" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Facturación electrónica" })).toHaveAttribute("href", "/");
  });
});
