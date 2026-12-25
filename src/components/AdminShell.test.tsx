import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import { json, stubApi } from "@/test/api";
import { route } from "@/test/navigation";

import { AdminShell } from "./AdminShell";

const ME = { id: "77777777-7777-4777-8777-777777777777", email: "admin@example.test", emailVerified: true, platformAdmin: true };

const shell = () => (
  <AdminShell userName="Ana Admin">
    <p>contenido</p>
  </AdminShell>
);

describe("AdminShell", () => {
  it("offers only the panel and the account, not the application", async () => {
    route.pathname = "/admin/account";
    stubApi({ "GET /auth/me": () => json(200, ME) });
    render(shell());

    expect(await screen.findByText("contenido")).toBeInTheDocument();
    expect(screen.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual(["/admin", "/admin/plans", "/admin/account"]);
    expect(screen.getByRole("link", { name: "Mi cuenta" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Suscripciones" })).not.toHaveAttribute("aria-current");
  });

  it("closes the phone menu on reaching another screen", async () => {
    route.pathname = "/admin";
    stubApi({ "GET /auth/me": () => json(200, ME) });
    const { rerender } = render(shell());
    await screen.findByText("contenido");
    await userEvent.click(screen.getByRole("button", { name: "Menú" }));
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "true");

    route.pathname = "/admin/account";
    rerender(shell());
    expect(screen.getByRole("button", { name: "Menú" })).toHaveAttribute("aria-expanded", "false");
  });
});
