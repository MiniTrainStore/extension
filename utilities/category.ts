import { useSettingsStore } from "@/stores/settings";
import { CombinedProduct } from "./settings";
import { compilePattern } from "./pattern";

export const COMPILED_CATEGORIES = computed(() => {
  const settings = useSettingsStore();

  // An invalid pattern must not stop the classification with the other ones.
  return settings.categories.value.flatMap((cat) => {
    const regex = compilePattern(cat.pattern);
    return regex ? [{ ...cat, regex }] : [];
  });
});

export function getCategoryForProduct(product: CombinedProduct): string | null {
  const title = product.listing.title;

  // Strip 2 first words (e.g., "Train Jouet") to focus on the model name
  const titleWithoutPrefix = title.split(" ").slice(2).join(" ");

  for (const cat of COMPILED_CATEGORIES.value) {
    if (cat.regex.test(titleWithoutPrefix)) {
      return cat.category;
    }
  }

  // If no match without prefix, try with full title as fallback
  for (const cat of COMPILED_CATEGORIES.value) {
    if (cat.regex.test(title)) {
      return cat.category;
    }
  }

  return null;
}
