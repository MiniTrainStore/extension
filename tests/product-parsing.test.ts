import { describe, expect, it } from "vitest";
import { getDescription } from "@/utilities/product/parsing";

describe("getDescription", () => {
  it("keeps the line breaks of <br> elements", async () => {
    document.body.innerHTML =
      '<div data-qa-id="adview_description_container"><p>Locomotive<br>Masse : 31 g<br/>Bon état</p></div>';

    expect(await getDescription()).toBe("Locomotive\nMasse : 31 g\nBon état");
  });
});
