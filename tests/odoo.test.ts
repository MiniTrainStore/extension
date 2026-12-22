import { afterEach, describe, expect, it, vi } from "vitest";
import { useSettingsStore } from "@/stores/settings";
import { getAllProducts } from "@/utilities/odoo";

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
    expect(requests[0].domain).toEqual([]);
  });
});
