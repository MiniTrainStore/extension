import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useSettingsStore } from "@/stores/settings";
import { scrapeProfileAllPages } from "@/utilities/profile/navigation";
import { ProductState } from "@/utilities/settings";

const PROFILE_URL = "https://www.leboncoin.fr/profile/seller";

interface Site {
  pages: string[][];
  /** Number of page buttons on screen. */
  window?: number;
  /** Replaces the normal effect of a press on a page button. */
  onClick?: (page: number, show: () => void) => void;
}

function article(id: string): string {
  const link = id === "unreadable" ? "" : `<a href="/ad/collection/${id}"></a>`;
  return `<article data-qa-id="aditem_container">${link}<h3>${id}</h3><span data-qa-id="aditem_price">5 €</span></article>`;
}

function open({ pages, window: size = pages.length, onClick }: Site) {
  function show(page: number) {
    const first = Math.max(1, Math.min(page - 1, pages.length - size + 1));
    const buttons = Array.from({ length: size }, (_, i) => first + i)
      .map(
        (n) =>
          `<button data-spark-component="pagination-item" data-index="${n}">${n}</button>`,
      )
      .join("");
    document.body.innerHTML =
      pages[page - 1].map(article).join("") + (pages.length ? buttons : "");

    document.querySelectorAll("button").forEach((button) => {
      const n = Number(button.dataset.index);
      button.addEventListener("click", () => {
        if (onClick) onClick(n, () => show(n));
        else show(n);
      });
    });
  }

  show(1);
}

async function walk() {
  const result = scrapeProfileAllPages("seller");
  await vi.runAllTimersAsync();
  return result;
}

const settings = useSettingsStore();

/** « gone » is a saved listing that no page shows. */
function state(id = "gone") {
  return settings.getProduct(id)?.listing.state;
}

beforeEach(() => {
  vi.useFakeTimers();
  (
    window as unknown as { happyDOM: { setURL(url: string): void } }
  ).happyDOM.setURL(PROFILE_URL);
  settings.addProfile("seller", "Seller");
  settings.updateProductListing("seller", {
    gone: {
      title: "gone",
      price: 5,
      url: "https://www.leboncoin.fr/ad/collection/gone",
      date: null,
      state: ProductState.ACTIVE,
      thumbnail: "",
      scrapedAt: "",
    },
  });
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

const PAGES = [["1", "2"], ["3", "4"], ["5"]];

describe("scrapeProfileAllPages", () => {
  it("marks the missing listings after a complete walk", async () => {
    open({ pages: PAGES });

    expect(await walk()).toBe("complete");
    expect(state()).toBe(ProductState.REMOVED);
    expect(state("5")).toBe(ProductState.ACTIVE);
  });

  it("follows a pagination that shows a window of the pages", async () => {
    open({ pages: [["1"], ["2"], ["3"], ["4"], ["5"]], window: 3 });

    expect(await walk()).toBe("complete");
    expect(state("5")).toBe(ProductState.ACTIVE);
  });

  it("waits for a slow page", async () => {
    open({ pages: PAGES, onClick: (_, show) => setTimeout(show, 8000) });

    expect(await walk()).toBe("complete");
    expect(state("5")).toBe(ProductState.ACTIVE);
  });

  it.each<[string, Site]>([
    [
      "a challenge page keeps the buttons",
      {
        pages: PAGES,
        onClick: (page, show) => {
          if (page === 1) return show();
          document.querySelectorAll("article").forEach((a) => a.remove());
        },
      },
    ],
    ["the clicks have no effect", { pages: PAGES, onClick: () => {} }],
    [
      "a page stops before the last one",
      {
        pages: PAGES,
        onClick: (page, show) => {
          if (page < 3) show();
        },
      },
    ],
    ["a listing is unreadable", { pages: [["1"], ["2", "unreadable"]] }],
  ])("marks no listing when %s", async (_, site) => {
    open(site);

    expect(await walk()).toBe("partial");
    expect(state()).toBe(ProductState.ACTIVE);
  });

  it("marks no listing without pagination", async () => {
    open({ pages: [["1"]] });
    document.querySelector("button")?.remove();

    expect(await walk()).toBe("partial");
    expect(state()).toBe(ProductState.ACTIVE);
    expect(state("1")).toBe(ProductState.ACTIVE);
  });

  it.each([
    ["for another page", "https://www.leboncoin.fr/"],
    ["for another profile", "https://www.leboncoin.fr/profile/other"],
  ])("saves nothing when the seller leaves %s", async (_, url) => {
    open({
      pages: PAGES,
      onClick: (page, show) => {
        if (page === 2) {
          (
            window as unknown as { happyDOM: { setURL(url: string): void } }
          ).happyDOM.setURL(url);
        }
        show();
      },
    });

    expect(await walk()).toBe("left");
    expect(state()).toBe(ProductState.ACTIVE);
    expect(settings.getProduct("1")).toBeNull();
  });
});
