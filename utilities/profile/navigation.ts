import { useSettingsStore } from "@/stores/settings";
import { ProductListing } from "@/utilities/settings";
import {
  getProfilePaginationButton,
  getProfilePaginationButtons,
  parseProfilePage,
} from "@/utilities/profile/parsing";
import { ARTICLES_SELECTOR, LINK_SELECTOR } from "./selectors";
import { getProfileIdentifierFromUrl } from "./location";
import { waitUntil } from "@/utilities/wait";

export function waitForProfilePageLoad(): Promise<boolean> {
  return waitUntil(
    () => document.querySelectorAll(ARTICLES_SELECTOR).length > 0,
  );
}

/** Identifies the listings that the page shows. */
function getPageContent(): string {
  return Array.from(document.querySelectorAll(ARTICLES_SELECTOR), (article) =>
    article.querySelector(LINK_SELECTOR)?.getAttribute("href"),
  ).join(" ");
}

/**
 * Waits until the page shows other listings than `previous`, and until they no
 * longer change. Gives up after a limit.
 */
function waitForNewContent(previous: string): Promise<boolean> {
  let lastSeen = previous;
  return waitUntil(
    () => {
      const content = getPageContent();
      const isReady =
        content !== "" && content !== previous && content === lastSeen;
      lastSeen = content;
      return isReady;
    },
    { attempts: 30 },
  );
}

function getHighestPageNumber(): number {
  return Math.max(
    0,
    ...getProfilePaginationButtons().map(
      (button) => Number(button.getAttribute("data-index")) || 0,
    ),
  );
}

export type WalkResult =
  | "complete" // the missing listings are now marked as removed
  | "partial" // saved, but no listing is marked as removed
  | "empty" // nothing read, nothing saved
  | "left"; // the seller left the profile, nothing saved

/**
 * Reads all the pages of a profile. A listing is marked as removed only when
 * the walk is sure that it read every page.
 */
export async function scrapeProfileAllPages(
  userIdentifier: string,
): Promise<WalkResult> {
  const settings = useSettingsStore();
  const allProducts: Record<string, ProductListing> = {};

  const hasLeft = () =>
    getProfileIdentifierFromUrl(new URL(window.location.href)) !==
    userIdentifier;

  /** Returns false when the page does not prove that the walk goes well. */
  function readPage(): boolean {
    const { products } = parseProfilePage();
    const identifiers = Object.keys(products);
    const hasNewListing = identifiers.some((id) => !(id in allProducts));
    Object.assign(allProducts, products);

    const articles = document.querySelectorAll(ARTICLES_SELECTOR);
    return hasNewListing && identifiers.length === articles.length;
  }

  let isComplete = true;
  let highestPage = getHighestPageNumber();
  let lastPageRead = 0;

  if (highestPage === 0) {
    // Without pagination, nothing shows that this page holds every listing.
    readPage();
    isComplete = false;
  }

  // The pagination can show a window of the pages only: continue while the
  // button of the next page exists.
  for (let pageNum = 1; highestPage > 0; pageNum++) {
    const button = getProfilePaginationButton(pageNum);
    if (!button) break;

    const isCurrent = button.disabled || button.hasAttribute("aria-current");
    if (!isCurrent) {
      const previous = getPageContent();
      button.click();
      // The first page can be the page on screen: its content then stays.
      // The checks of the next pages find a click that had no effect.
      await waitForNewContent(previous);
    } else if (pageNum > 1) {
      // The walk did not start on the first page.
      isComplete = false;
    }

    if (hasLeft()) return "left";

    const listingsBefore = Object.keys(allProducts).length;
    if (!readPage()) {
      isComplete = false;
      // No new listing: a challenge page, or a click without effect.
      if (Object.keys(allProducts).length === listingsBefore) break;
    }

    lastPageRead = pageNum;
    highestPage = Math.max(highestPage, getHighestPageNumber());
  }

  if (hasLeft()) return "left";
  if (Object.keys(allProducts).length === 0) return "empty";
  if (lastPageRead < highestPage) isComplete = false;

  settings.updateProductListing(userIdentifier, allProducts, isComplete);
  return isComplete ? "complete" : "partial";
}
