import { describe, expect, it } from "vitest";
import { discountPercent, formatMoney, Product } from "./api";

describe("web api helpers", () => {
  it("formats VND and calculates sale percent", () => {
    expect(formatMoney(349000, "VND")).toContain("349.000");
    expect(discountPercent({ priceCents: 349000, compareAtPriceCents: 499000 } as Product)).toBe(30);
  });
});
