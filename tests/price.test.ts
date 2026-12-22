import { describe, expect, it } from "vitest";
import { hasPrice, parseFrenchPrice } from "@/utilities/price";

describe("parseFrenchPrice", () => {
  it.each([
    ["12 €", 12],
    ["12,50 €", 12.5],
    ["12.50 €", 12.5],
    ["0,50€", 0.5],
    ["1 250 €", 1250],
    ["1\u202f250\u00a0€", 1250],
    ["1.250,90 €", 1250.9],
    ["Prix : 35 €", 35],
    ["35", 35],
  ])("reads %j", (text, price) => {
    expect(parseFrenchPrice(text)).toBe(price);
  });

  it.each(["", "Gratuit", "€", "0 €", "20 € 15 €", "12,345,6 €", "Lot de 3"])(
    "rejects %j",
    (text) => {
      expect(parseFrenchPrice(text)).toBeNull();
    },
  );

  it("rejects the values that former versions stored", () => {
    expect(hasPrice(0)).toBe(false);
    expect(hasPrice(Number.NaN)).toBe(false);
    expect(hasPrice(null)).toBe(false);
    expect(hasPrice(0.5)).toBe(true);
  });
});
