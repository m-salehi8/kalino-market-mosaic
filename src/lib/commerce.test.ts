import { describe, expect, it } from "vitest";

import { productById } from "@/data/catalog";

import { cartTotal, discountPercent, nextCartQuantity, normalizeSearch, productMatches } from "./commerce";

describe("storefront commerce rules", () => {
  it("calculates the reference discount for the power bank as 17 percent", () => {
    const product = productById("bank");
    expect(product).toBeDefined();
    expect(discountPercent(product!)).toBe(17);
  });

  it("limits every cart line to 99 items and removes it at zero", () => {
    expect(nextCartQuantity(99, 1)).toBe(99);
    expect(nextCartQuantity(1, -99)).toBe(0);
  });

  it("normalizes Persian digits and Arabic letters in product search", () => {
    expect(normalizeSearch("  نُوا ۲۰۰۰۰ ")).toBe("نُوا 20000");
    expect(productMatches(productById("bank")!, "نُوا ۲۰۰۰۰")).toBe(true);
    expect(productMatches(productById("case")!, "آيفون")).toBe(true);
  });

  it("sums product prices by quantity and ignores unknown mock items", () => {
    expect(cartTotal({ bank: 2, case: 1, unknown: 5 })).toBe(4200000);
  });
});
