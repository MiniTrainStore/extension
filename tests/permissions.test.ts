import { describe, expect, it, vi } from "vitest";
import content from "@/entrypoints/content";
import config from "../wxt.config";

// The test reads the declaration only: do not load the Vue buttons.
vi.mock("@/entrypoints/content/profile-button", () => ({}));
vi.mock("@/entrypoints/content/product-button", () => ({}));

describe("rights of the extension", () => {
  it("asks for HTTPS sites, and for a local server", () => {
    const manifest = config.manifest as { host_permissions: string[] };

    expect(manifest.host_permissions).toEqual([
      "https://*/*",
      "http://localhost/*",
      "http://127.0.0.1/*",
    ]);
  });

  it("runs on the HTTPS pages of Leboncoin only", () => {
    expect(content.matches).toEqual(["https://*.leboncoin.fr/*"]);
  });
});
