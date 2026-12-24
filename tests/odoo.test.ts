import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSettingsStore } from "@/stores/settings";
import {
  downloadAndCropImageAsBase64,
  exportProduct,
  getAllProducts,
} from "@/utilities/odoo";
import { CombinedProduct, ProductState } from "@/utilities/settings";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("getAllProducts", () => {
  it("reads every page, without a filter on the name", async () => {
    useSettingsStore().odoo.value.url = "https://shop.example.com";
    const products = Array.from({ length: 450 }, (_, index) => ({
      id: index + 1,
      display_name: `Wagon ${index}`,
      default_code: `${index}`,
      active: true,
    }));
    const requests: { domain: unknown[]; offset: number; limit: number }[] = [];
    vi.stubGlobal("fetch", async (_: string, init: RequestInit) => {
      const body = JSON.parse(init.body as string);
      requests.push(body);
      return new Response(
        JSON.stringify(products.slice(body.offset, body.offset + body.limit)),
      );
    });

    expect(await getAllProducts()).toHaveLength(450);
    expect(requests.map((request) => request.offset)).toEqual([0, 200, 400]);
    // No filter on the name, and the archived products too.
    expect(requests[0].domain).toEqual([["active", "in", [true, false]]]);
  });
});

type Body = Record<string, unknown>;

/** Like Odoo: a search leaves the archived records out without `active`. */
function simulateOdoo(products: { id: number; active: boolean }[]) {
  const writes: Body[] = [];
  const created: Body[] = [];
  vi.stubGlobal("fetch", async (url: string, init: RequestInit) => {
    const body = JSON.parse(init.body as string);
    let result: unknown = [];
    if (url.endsWith("product.template/search_read")) {
      const all = body.domain.some((leaf: unknown[]) => leaf[0] === "active");
      result = products
        .filter((product) => all || product.active)
        .sort((a, b) => Number(b.active) - Number(a.active) || b.id - a.id)
        .map(({ id }) => ({ id, display_name: "Wagon" }));
    } else if (url.endsWith("account.tax/search_read")) {
      result = [{ id: 1, display_name: "0% EXEMPT G" }];
    } else if (url.endsWith("product.template/create")) {
      created.push(body);
      result = [99];
    } else if (url.endsWith("product.template/write")) {
      writes.push(body);
    }
    return new Response(JSON.stringify(result));
  });
  return { writes, created };
}

function listing(description?: string): CombinedProduct {
  return {
    identifier: "123",
    listing: {
      title: "Objet",
      price: 5,
      url: "https://www.leboncoin.fr/ad/collection/123",
      date: null,
      state: ProductState.ACTIVE,
      thumbnail: "",
      scrapedAt: "",
    },
    detail:
      description === undefined
        ? undefined
        : { description, photos: [], scrapedAt: "" },
  };
}

describe("exportProduct", () => {
  beforeEach(() => {
    const settings = useSettingsStore();
    settings.odoo.value.url = "https://shop.example.com";
    settings.categories.value = [];
    settings.tags.value = [];
  });

  it("updates an archived product instead of a second creation", async () => {
    const odoo = simulateOdoo([{ id: 7, active: false }]);

    const result = await exportProduct(listing("Très bon état"));

    expect(result).toMatchObject({ success: true, updated: true });
    expect(odoo.created).toEqual([]);
    expect(odoo.writes[0]).toMatchObject({ ids: [7], vals: { active: true } });
  });

  it("prefers the active product", async () => {
    simulateOdoo([
      { id: 9, active: false },
      { id: 7, active: true },
    ]);

    const result = await exportProduct(listing("Très bon état"));

    expect(result.productId).toBe(7);
  });
});

describe("update of a product", () => {
  beforeEach(() => {
    useSettingsStore().odoo.value.url = "https://shop.example.com";
  });

  it("does not erase the main photo when the listing has none", async () => {
    const odoo = simulateOdoo([{ id: 7, active: true }]);

    await exportProduct(listing("Très bon état"));

    expect(odoo.writes[0]).not.toHaveProperty("vals.image_1920");
  });

  it.each([undefined, ""])(
    "is refused for an active listing with the details %j",
    async (description) => {
      const odoo = simulateOdoo([{ id: 7, active: true }]);

      const result = await exportProduct(listing(description));

      expect(result.success).toBe(false);
      expect(result.error).toContain("Détails de l'annonce manquants");
      expect(odoo.writes).toEqual([]);
    },
  );
});

describe("address of Odoo", () => {
  it.each(["http://shop.example.com", "ftp://shop.example.com", "example"])(
    "does not receive the API key at %j",
    async (url) => {
      useSettingsStore().odoo.value.url = url;
      const fetch = vi.fn();
      vi.stubGlobal("fetch", fetch);

      await expect(getAllProducts()).rejects.toThrow("https://");
      expect(fetch).not.toHaveBeenCalled();
    },
  );

  it.each([
    "https://shop.example.com",
    "http://localhost:8069",
    "http://127.0.0.1:8069",
  ])("is accepted as %j", async (url) => {
    useSettingsStore().odoo.value.url = url;
    vi.stubGlobal("fetch", async () => new Response("[]"));

    await expect(getAllProducts()).resolves.toEqual([]);
  });
});

describe("downloadAndCropImageAsBase64", () => {
  it.each([
    "http://192.168.1.1/snapshot.jpg",
    "https://img.leboncoin.fr.example.com/b.jpg",
  ])("does not request %j", async (url) => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);

    await expect(downloadAndCropImageAsBase64(url)).rejects.toThrow();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("follows no redirect to another address", async () => {
    const fetch = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", fetch);

    const url = "https://img.leboncoin.fr/photo.jpg";
    await expect(downloadAndCropImageAsBase64(url)).rejects.toThrow();
    expect(fetch).toHaveBeenCalledWith(url, { redirect: "error" });
  });
});
