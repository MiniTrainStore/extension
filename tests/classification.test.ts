import { describe, expect, it } from "vitest";
import { useSettingsStore } from "@/stores/settings";
import { getCategoryForProduct } from "@/utilities/category";
import { getTagsForProduct } from "@/utilities/tag";
import { CombinedProduct } from "@/utilities/settings";

const product = {
  identifier: "1",
  listing: { title: "Train Jouet Locomotive Jouef" },
} as unknown as CombinedProduct;

describe("classification", () => {
  it("ignores an invalid pattern of the user", () => {
    const settings = useSettingsStore();
    settings.categories.value = [
      { pattern: "(", category: "Invalide" },
      { pattern: "locomotive", category: "Locomotives" },
    ];
    settings.tags.value = [
      { pattern: "[", tag: "Invalide" },
      { pattern: "jouef", tag: "Jouef" },
    ];

    expect(getCategoryForProduct(product)).toBe("Locomotives");
    expect(getTagsForProduct(product)).toEqual(["Jouef"]);
  });
});
