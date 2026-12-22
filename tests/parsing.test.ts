import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseDate, parseProduct } from "@/utilities/profile/parsing";

beforeEach(() => {
  vi.useFakeTimers();
  // A Tuesday.
  vi.setSystemTime(new Date(2026, 11, 22, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

function day(date: string | null): string | null {
  return date && new Date(date).toLocaleDateString("fr-FR");
}

describe("parseDate", () => {
  it.each([
    ["Aujourd’hui à 10:00", "22/12/2026"],
    ["Aujourd'hui", "22/12/2026"],
    ["hier à 09:12", "21/12/2026"],
    ["samedi dernier", "19/12/2026"],
    ["mardi dernier", "15/12/2026"],
    ["02/01/2023", "02/01/2023"],
  ])("reads %j", (text, expected) => {
    expect(day(parseDate(text))).toBe(expected);
  });

  it.each(["", "N/A", "Hiver", "31/02/2023", "il y a 3 jours"])(
    "does not turn %j into today",
    (text) => {
      expect(parseDate(text)).toBeNull();
    },
  );
});

function article(inner: string): Element {
  const element = document.createElement("article");
  element.innerHTML = `<a href="/ad/collection/123"></a><h3>Train Jouef Locomotive</h3>${inner}`;
  return element;
}

describe("parseProduct", () => {
  it("keeps the decimal separator of the price", () => {
    const parsed = parseProduct(
      article('<span data-qa-id="aditem_price">12,50 €</span>'),
    );

    expect(parsed?.identifier).toBe("123");
    expect(parsed?.product.price).toBe(12.5);
    expect(parsed?.product.date).toBeNull();
  });

  it("keeps a listing without a price, so that it is not seen as removed", () => {
    expect(parseProduct(article(""))?.product.price).toBeNull();
  });
});
