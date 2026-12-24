// @vitest-environment node
import { NextRequest } from "next/server";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import { fakeCookieJar } from "@/test/cookies";

import { POST as resetPassword } from "./password-reset/route";
import { POST as requestPasswordReset } from "./password-reset/request/route";
import { POST as register } from "./register/route";

const incoming = vi.hoisted(() => ({ jar: undefined as unknown }));
vi.mock("next/headers", () => ({ cookies: async () => incoming.jar }));

const APP = "http://localhost:3000";
const API = "http://api.interno:8080";

beforeAll(() => {
  vi.stubEnv("API_BASE_URL", API);
  vi.stubEnv("APP_BASE_URL", APP);
  vi.stubEnv("SESSION_SECRET", "un-secreto-de-pruebas-de-mas-de-treinta-y-dos-caracteres");
});

afterAll(() => {
  vi.unstubAllEnvs();
});

beforeEach(() => {
  incoming.jar = fakeCookieJar();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

/** La API limita estas peticiones por IP: sin la del navegador, todos los usuarios gastarían el cupo de la web. */
describe("IP del navegador en las rutas públicas de la cuenta", () => {
  it.each([
    { path: "register", post: register, body: { email: "ana@example.test", password: "una contraseña larga" } },
    { path: "password-reset/request", post: requestPasswordReset, body: { email: "ana@example.test" } },
    { path: "password-reset", post: resetPassword, body: { token: "codigo", newPassword: "una contraseña larga" } },
  ])("passes it to the API on $path", async ({ path, post, body }) => {
    const api = vi.fn(async () => new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", api);

    const response = await post(
      new NextRequest(`${APP}/auth/${path}`, {
        method: "POST",
        headers: {
          "X-Requested-With": "einvoice-web",
          Origin: APP,
          "Sec-Fetch-Site": "same-origin",
          "Content-Type": "application/json",
          // La primera la inventa el navegador; la última la añade el proxy de entrada.
          "X-Forwarded-For": "10.0.0.1, 203.0.113.9",
        },
        body: JSON.stringify(body),
      }),
    );

    expect(response.ok).toBe(true);
    const [url, init] = api.mock.calls[0] as unknown as [URL, RequestInit];
    expect(String(url)).toBe(`${API}/api/v1/auth/${path}`);
    expect(JSON.parse(String(init.body))).toEqual(body);
    expect(new Headers(init.headers).get("X-Forwarded-For")).toBe("203.0.113.9");
  });
});
