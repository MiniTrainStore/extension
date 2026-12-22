import { describe, expect, it } from "vitest";
import { useSettingsStore } from "@/stores/settings";
import { DEFAULT_SETTINGS } from "@/utilities/settings";

describe("reset", () => {
  it("restores the default values, more than once", () => {
    const settings = useSettingsStore();
    const defaults = structuredClone(DEFAULT_SETTINGS);

    for (let attempt = 0; attempt < 2; attempt++) {
      settings.addTag("Extra", "extra");
      settings.categories.value[0].category = "Modifiée";
      settings.odoo.value.apiKey = "key";
      settings.addProfile("seller", "Seller");

      settings.reset();

      expect(settings.export()).toEqual(defaults);
    }
    expect(DEFAULT_SETTINGS).toEqual(defaults);
  });
});
