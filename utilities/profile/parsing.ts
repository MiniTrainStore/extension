import { ProductListing, ProductState } from "../settings";
import { getProductIdentifierFromUrl } from "../product/location";
import { parseFrenchPrice } from "../price";
import {
  ARTICLES_SELECTOR,
  BADGE_SELECTOR,
  DATE_SELECTOR,
  IMAGE_SELECTOR,
  LINK_SELECTOR,
  PAGINATION_BUTTON_SELECTOR,
  PAGINATION_BUTTONS_SELECTOR,
  PRICE_SELECTOR,
  TITLE_SELECTOR,
} from "./selectors";

export function parseProfileName(): string | null {
  // Try multiple selectors for the profile name
  const selectors = [
    "h1.text-headline-1",
    "h1.text-display-3",
    "#mainContent h1",
  ];

  for (const selector of selectors) {
    const elem = document.querySelector(selector);
    if (elem && elem.textContent?.trim()) {
      return elem.textContent.trim();
    }
  }

  return null;
}

function getLastWeekdayDate(weekday: number): string {
  const today = new Date();
  const lastWeekday = new Date(today);
  lastWeekday.setDate(
    today.getDate() - ((today.getDay() + 7 - weekday) % 7 || 7),
  );
  return lastWeekday.toISOString();
}

const WEEKDAYS = [
  "dimanche",
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
];

/** Returns null when the date is unreadable. */
export function parseDate(dateStr: string): string | null {
  const text = dateStr.toLocaleLowerCase().replace(/’/g, "'");

  if (text.includes("aujourd'hui")) {
    return new Date().toISOString();
  }

  const weekday = WEEKDAYS.findIndex((day) => text.includes(`${day} dernier`));
  if (weekday !== -1) {
    return getLastWeekdayDate(weekday);
  }

  if (/\bhier\b/.test(text)) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday.toISOString();
  }

  const match = text.match(/(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (match) {
    const [, day, month, year] = match.map(Number);
    const date = new Date(year, month - 1, day);
    // `Date` turns 31/02 into a day of March.
    if (date.getMonth() === month - 1 && date.getDate() === day) {
      return date.toISOString();
    }
  }

  return null;
}

export function parseProduct(article: Element): {
  identifier: string;
  product: ProductListing;
} | null {
  try {
    // Get the URL first to extract ID
    const linkElem = article.querySelector(LINK_SELECTOR) as HTMLAnchorElement;
    const relativeUrl = linkElem?.getAttribute("href") || "";
    const fullUrl = relativeUrl
      ? `https://www.leboncoin.fr${relativeUrl}`
      : "N/A";

    const identifier = getProductIdentifierFromUrl(new URL(fullUrl));

    if (!identifier) {
      throw new Error("Could not extract product identifier from URL");
    }

    // Get the title
    const titleElem = article.querySelector(TITLE_SELECTOR);
    const title = titleElem?.textContent?.trim() || "N/A";

    // Get the price
    const priceElem = article.querySelector(PRICE_SELECTOR);
    const price = parseFrenchPrice(priceElem?.textContent ?? "");

    // Get the thumbnail image
    const thumbnailElem = article.querySelector(
      IMAGE_SELECTOR,
    ) as HTMLImageElement;
    const thumbnail = thumbnailElem?.getAttribute("src") || "";

    // Check if the product is sold
    let state = ProductState.ACTIVE;
    const badge = article.querySelector(BADGE_SELECTOR);
    if (badge && badge.textContent?.trim() === "Vendu") {
      state = ProductState.PURCHASE_COMPLETED;
    } else if (badge && badge.textContent?.trim() === "Achat en cours") {
      state = ProductState.PURCHASE_PENDING;
    }

    // Get the date
    const datePosted =
      article.querySelector(DATE_SELECTOR)?.textContent?.trim() ?? "";

    console.log(
      `Parsed product - ID: ${identifier}, Title: ${title}, Price: ${price}, Date: ${datePosted}, State: ${state}`,
    );

    const date = parseDate(datePosted);

    console.log(`Parsed ${datePosted} into ISO date: ${date}`);

    return {
      identifier,
      product: {
        title,
        price,
        url: fullUrl,
        date,
        state,
        thumbnail,
        scrapedAt: new Date().toISOString(),
      },
    };
  } catch (e) {
    console.error("Error parsing article:", e);
    return null;
  }
}

export function parseProfilePage(): {
  username: string;
  products: Record<string, ProductListing>;
} {
  const profileName = parseProfileName() || "Unknown Seller";

  const articles = document.querySelectorAll(ARTICLES_SELECTOR);
  console.log(`Found ${articles.length} articles on current page`);

  const products: Record<string, ProductListing> = {};
  articles.forEach((article) => {
    const product = parseProduct(article);
    if (product) {
      products[product.identifier] = product.product;
    }
  });

  return { username: profileName, products };
}

export function getProfilePaginationButtons(): HTMLButtonElement[] {
  return Array.from(
    document.querySelectorAll(PAGINATION_BUTTONS_SELECTOR),
  ) as HTMLButtonElement[];
}

export function getProfilePaginationButton(
  pageNum: number,
): HTMLButtonElement | null {
  return document.querySelector(
    PAGINATION_BUTTON_SELECTOR(pageNum),
  ) as HTMLButtonElement | null;
}
