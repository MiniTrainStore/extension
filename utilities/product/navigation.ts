import { waitUntil } from "@/utilities/wait";

export function waitForProductPageLoad(): Promise<boolean> {
  // Description container or image viewer of the ad.
  return waitUntil(() =>
    Boolean(
      document.querySelector('[data-qa-id="adview_description_container"]') ||
      document.querySelector('div[data-test-id="description"]') ||
      document.querySelector('div[data-test-id="image-viewer"]') ||
      document.querySelector("button > img"),
    ),
  );
}
