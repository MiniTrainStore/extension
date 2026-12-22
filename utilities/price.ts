// An amount in French notation: « 12 », « 12,50 », « 1 250 » or « 1.250,00 ».
// A dot before one or two digits is also a decimal separator.
const AMOUNT =
  /^(?<units>\d{1,3}(?:[\s.]\d{3})+|\d+)(?:[,.](?<cents>\d{1,2}))?$/;
const AMOUNTS_IN_EUROS = /\d(?:[\d\s.,]*\d)?(?=\s*€)/g;

/**
 * Reads a price of a Leboncoin page. Returns null when the price is missing, or
 * when the text does not give exactly one positive amount.
 */
export function parseFrenchPrice(text: string): number | null {
  const amounts = text.match(AMOUNTS_IN_EUROS) ?? [text.trim()];
  if (amounts.length !== 1) return null;

  const groups = amounts[0].match(AMOUNT)?.groups;
  if (!groups) return null;

  const price = Number(
    `${groups.units.replace(/[\s.]/g, "")}.${groups.cents ?? "0"}`,
  );
  return price > 0 ? price : null;
}

/** Also rejects the 0 and NaN that former versions stored. */
export function hasPrice(price: number | null): price is number {
  return typeof price === "number" && price > 0;
}

export const MISSING_PRICE_MESSAGE =
  "Prix manquant ou illisible : export bloqué. Corrigez l'annonce puis récupérez à nouveau les annonces.";
