import { render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";

import { json, problem, stubApi } from "@/test/api";
import { router } from "@/test/navigation";

import { ApplicationGate } from "./ApplicationGate";

const ME = { id: "11111111-1111-4111-8111-111111111111", email: "ana@example.test", emailVerified: true };

function renderGate() {
  return render(
    <ApplicationGate>
      <p>aplicación</p>
    </ApplicationGate>,
  );
}

beforeEach(() => {
  router.replace.mockClear();
});

describe("ApplicationGate", () => {
  it("sends whoever administers the platform to the panel, without showing the application", async () => {
    stubApi({ "GET /auth/me": () => json(200, { ...ME, platformAdmin: true }) });
    renderGate();

    await waitFor(() => expect(router.replace).toHaveBeenCalledWith("/admin"));
    expect(screen.queryByText("aplicación")).not.toBeInTheDocument();
  });

  it("shows the application to every other account, once it knows it is not an administrator", async () => {
    stubApi({ "GET /auth/me": () => json(200, { ...ME, platformAdmin: false }) });
    renderGate();

    expect(screen.queryByText("aplicación")).not.toBeInTheDocument();
    expect(await screen.findByText("aplicación")).toBeInTheDocument();
    expect(router.replace).not.toHaveBeenCalled();
  });

  it("does not leave anyone without the application if the account cannot be read", async () => {
    stubApi({ "GET /auth/me": () => problem(500, "INTERNAL_ERROR") });
    renderGate();

    expect(await screen.findByText("aplicación")).toBeInTheDocument();
    expect(router.replace).not.toHaveBeenCalled();
  });
});
