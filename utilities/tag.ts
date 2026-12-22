import { useSettingsStore } from "@/stores/settings";
import { CombinedProduct } from "./settings";
import { compilePattern } from "./pattern";

export const COMPILED_TAGS = computed(() => {
  const settings = useSettingsStore();

  // An invalid pattern must not stop the classification with the other ones.
  return settings.tags.value.flatMap((tag) => {
    const regex = compilePattern(tag.pattern);
    return regex ? [{ ...tag, regex }] : [];
  });
});

export function getTagsForProduct(product: CombinedProduct): string[] {
  const tags: string[] = [];
  const title = product.listing.title;

  COMPILED_TAGS.value.forEach((tag) => {
    if (tag.regex.test(title)) {
      tags.push(tag.tag);
    }
  });

  return tags;
}
