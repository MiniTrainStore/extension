import { useSettingsStore } from "@/stores/settings";
import { ProductListing } from "@/utilities/settings";
import {
  getProfilePaginationButton,
  getProfilePaginationButtons,
  parseProfilePage,
} from "@/utilities/profile/parsing";
import { ARTICLES_SELECTOR } from "./selectors";
import { waitUntil } from "@/utilities/wait";

export function waitForProfilePageLoad(): Promise<boolean> {
  return waitUntil(
    () => document.querySelectorAll(ARTICLES_SELECTOR).length > 0,
  );
}

export async function scrapeProfileCurrentPage(
  settings: ReturnType<typeof useSettingsStore>,
  userIdentifier: string,
) {
  if (!settings.isProfileAdded(userIdentifier)) {
    console.log("Profile not added, skipping auto-scrape");
    return;
  }

  console.log(`Auto-scraping profile: ${userIdentifier}`);

  const profileData = parseProfilePage();

  if (profileData.products && Object.keys(profileData.products).length > 0) {
    const stats = await settings.updateProductListing(
      userIdentifier,
      profileData.products,
      true,
    );
    console.log(
      `✓ Saved products for ${profileData.username}: ${stats.added} added, ${stats.updated} updated`,
    );
    // if (stats.added > 0 || stats.updated > 0) {
    //   showNotification(
    //     `${stats.updated} mis à jour / ${stats.added} ajouté${stats.added > 1 ? "s" : ""}`,
    //   );
    // }
  }
}

export async function scrapeProfileAllPages(userIdentifier: string) {
  const settings = useSettingsStore();

  const allProducts: Record<string, ProductListing> = {};

  const pageButtons = getProfilePaginationButtons();
  const totalPages = pageButtons.length;

  console.log(`Found ${totalPages} pages to scrape`);

  // A profile with one page can have no pagination.
  if (totalPages === 0) {
    Object.assign(allProducts, parseProfilePage().products);
  }

  let isComplete = true;

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    // Navigate to next page if not the last one
    const nextPageButton = getProfilePaginationButton(pageNum);
    if (nextPageButton && !nextPageButton.disabled) {
      nextPageButton.click();
      // Wait for page to load
      await new Promise((resolve) => setTimeout(resolve, 2000));
    } else {
      console.log("No next page button found or disabled");
      isComplete = false;
      break;
    }

    // Scrape current page
    const { products } = parseProfilePage();

    // Merge into allProducts
    Object.entries(products).forEach(([id, product]) => {
      allProducts[id] = product;
    });

    console.log(
      `Scraped page ${pageNum}/${totalPages}: ${Object.keys(products).length} products`,
    );
  }

  // A walk that read nothing says nothing about the listings. Only a complete
  // walk shows that a listing is gone.
  if (Object.keys(allProducts).length === 0) return;

  settings.updateProductListing(userIdentifier, allProducts, isComplete);
}
