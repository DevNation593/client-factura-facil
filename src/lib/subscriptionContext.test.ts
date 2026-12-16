import { describe, expect, it } from "vitest";

import { subscription } from "@/test/render";

import { includesDocumentType, issueBlockedReason, subscriptionAllows, type TenantSubscription } from "./subscriptionContext";

describe("subscription rules on screen", () => {
  it("restricts nothing while the subscription is unknown", () => {
    for (const type of ["01", "03", "04", "05", "06", "07"]) {
      expect(includesDocumentType(null, type)).toBe(true);
      expect(subscriptionAllows(null, type)).toBe(true);
      expect(issueBlockedReason(null, type)).toBeNull();
    }
  });

  it("maps each document type to its submodule", () => {
    const only = (modules: TenantSubscription["modules"]) => subscription({ modules });
    expect(includesDocumentType(only(["INVOICE"]), "01")).toBe(true);
    expect(includesDocumentType(only(["INVOICE"]), "04")).toBe(false);
    expect(includesDocumentType(only(["CREDIT_NOTE"]), "04")).toBe(true);
    expect(includesDocumentType(only(["DEBIT_NOTE"]), "05")).toBe(true);
    expect(includesDocumentType(only(["DELIVERY_GUIDE"]), "06")).toBe(true);
    expect(includesDocumentType(only(["PURCHASE_SETTLEMENT"]), "03")).toBe(true);
    expect(includesDocumentType(only(["WITHHOLDING"]), "07")).toBe(true);
  });

  it("an inactive subscription keeps its submodules but allows issuing none", () => {
    const inactive = subscription({ status: "SUSPENDED", active: false });
    expect(includesDocumentType(inactive, "01")).toBe(true);
    expect(subscriptionAllows(inactive, "01")).toBe(false);
    expect(issueBlockedReason(inactive, "01")).toMatch(/no esté activa/);
    expect(issueBlockedReason(subscription({ modules: [] }), "01")).toMatch(/no incluye/);
  });
});
