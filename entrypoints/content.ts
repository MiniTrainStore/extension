import { waitForProfilePageLoad } from "@/utilities/profile/navigation";
import { getProfileIdentifierFromUrl } from "@/utilities/profile/location";
import { getProductIdentifierFromUrl } from "@/utilities/product/location";
import { waitForProductPageLoad } from "@/utilities/product/navigation";
import { setupProfileButton } from "./content/profile-button";
import { ContentScriptContext } from "wxt/utils/content-script-context";
import { setupProductButton } from "./content/product-button";

let profileButtonUi: ShadowRootContentScriptUi<void> | null = null;
let productButtonUi: ShadowRootContentScriptUi<void> | null = null;

export default defineContentScript({
  matches: ["https://*.leboncoin.fr/*"],
  main(ctx) {
    console.log("Leboncoin scraper loaded");

    // Initial page check
    checkAndHandlePage(ctx);
    // Listen for URL changes (for SPA navigation)
    let lastUrl = location.href;
    new MutationObserver(() => {
      const currentUrl = location.href;
      if (currentUrl !== lastUrl) {
        lastUrl = currentUrl;

        // Check the new page
        checkAndHandlePage(ctx);
      }
    }).observe(document, { subtree: true, childList: true });
  },
});

function checkAndHandlePage(ctx: ContentScriptContext) {
  // Check if we're on a profile page
  const url = new URL(window.location.href);

  const userIdentifier = getProfileIdentifierFromUrl(url);
  const productIdentifier = getProductIdentifierFromUrl(url);

  if (profileButtonUi) {
    profileButtonUi.remove();
    profileButtonUi = null;
  }

  if (productButtonUi) {
    productButtonUi.remove();
    productButtonUi = null;
  }

  if (userIdentifier) {
    // Wait for the page, then add the button. Only a press of the seller
    // reads the listings.
    waitForProfilePageLoad().then((loaded) => {
      if (!loaded) return;
      setupProfileButton(ctx).then((ui) => {
        profileButtonUi = ui;
      });
    });
  } else if (productIdentifier) {
    // Wait for the page, then add the button. Only a press of the seller
    // clicks on the page and reads the details.
    waitForProductPageLoad().then((loaded) => {
      if (!loaded) return;
      setupProductButton(ctx).then((ui) => {
        productButtonUi = ui;
      });
    });
  }
}
