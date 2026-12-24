const PHOTO_ORIGIN = "https://img.leboncoin.fr";

/**
 * The extension downloads a photo with its own rights, then sends it to the
 * shop. An address from the page must not reach another host.
 */
export function isListingPhotoUrl(url: string): boolean {
  return URL.canParse(url) && new URL(url).origin === PHOTO_ORIGIN;
}
