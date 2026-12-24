import { describe, expect, it } from "vitest";
import { getDescription, getPhotoUrls } from "@/utilities/product/parsing";

describe("getDescription", () => {
  it("keeps the line breaks of <br> elements", async () => {
    document.body.innerHTML =
      '<div data-qa-id="adview_description_container"><p>Locomotive<br>Masse : 31 g<br/>Bon état</p></div>';

    expect(await getDescription()).toBe("Locomotive\nMasse : 31 g\nBon état");
  });
});

describe("getPhotoUrls", () => {
  it("takes the pictures of the Leboncoin image host only", async () => {
    const photo = "https://img.leboncoin.fr/api/v1/images/a.jpg?rule=ad-thumb";
    document.body.innerHTML = [
      photo,
      "http://192.168.1.1/snapshot.jpg",
      "https://img.leboncoin.fr.example.com/b.jpg",
      "http://img.leboncoin.fr/c.jpg",
      "/d.jpg",
    ]
      .map((src) => `<button><img src="${src}"></button>`)
      .join("");

    expect(await getPhotoUrls()).toEqual([photo]);
  });
});
