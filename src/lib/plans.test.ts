import { describe, expect, it } from "vitest";

import { planPrice, planQuota, yearSavesTwoMonths, type PublicPlan } from "./plans";

const plan = (monthlyPrice: string, yearlyPrice: string | null): PublicPlan => ({
  code: "X",
  name: "X",
  description: "",
  monthlyPrice,
  yearlyPrice,
  documentsQuota: 1,
  featured: false,
});

describe("planes", () => {
  it("writes prices without empty cents", () => {
    expect(["0.00", "4.00", "12.50", "100.00"].map(planPrice)).toEqual(["$0", "$4", "$12.50", "$100"]);
  });

  it("describes the quota", () => {
    expect([1, 80, null].map(planQuota)).toEqual(["1 comprobante al mes", "80 comprobantes al mes", "Comprobantes sin límite"]);
  });

  it("announces two free months only when every paid plan gives them", () => {
    expect(yearSavesTwoMonths([plan("0.00", null), plan("4.00", "40.00"), plan("12.35", "123.50")])).toBe(true);
    expect(yearSavesTwoMonths([plan("4.00", "40.00"), plan("9.00", "95.00")])).toBe(false);
    expect(yearSavesTwoMonths([plan("4.00", null)])).toBe(false);
    expect(yearSavesTwoMonths([plan("0.00", null)])).toBe(false);
  });
});
