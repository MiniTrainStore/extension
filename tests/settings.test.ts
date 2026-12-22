import { describe, expect, it } from "vitest";
import { DEFAULT_SETTINGS, parseSettingsData } from "@/utilities/settings";

const backup = {
  ...DEFAULT_SETTINGS,
  odoo: { url: "https://shop.example.com", apiKey: "key" },
};

describe("parseSettingsData", () => {
  it("reads a backup and completes the missing values", () => {
    const settings = parseSettingsData(backup);

    expect(settings.odoo).toEqual({
      url: "https://shop.example.com",
      apiKey: "key",
      imageVerticalCropRatio: 0.06,
    });
    expect(settings.tags).toEqual(DEFAULT_SETTINGS.tags);
    expect(settings.categories).toEqual(DEFAULT_SETTINGS.categories);
  });

  it.each([
    ["no object", [], "objet de paramètres"],
    ["no configuration", { profiles: {} }, "configuration Odoo"],
    ["no tags", { ...backup, tags: undefined }, "tags"],
    ["a bad key", { ...backup, odoo: { url: "" } }, "Odoo du fichier"],
    ["a bad profile", { ...backup, profiles: { a: {} } }, "profil « a »"],
    ["a bad tag", { ...backup, tags: [{ tag: "x" }] }, "liste de tags"],
  ])("refuses a file with %s", (_, file, message) => {
    expect(() => parseSettingsData(file)).toThrow(message);
  });
});
