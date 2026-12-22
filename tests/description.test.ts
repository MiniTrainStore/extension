import { describe, expect, it } from "vitest";
import { listingDescriptionToHtml } from "@/utilities/odoo";

describe("listingDescriptionToHtml", () => {
  it("escapes the text of the listing and keeps the lines", () => {
    const html = listingDescriptionToHtml(
      '<img src=x onerror="alert(1)">\nA & B',
      'https://www.leboncoin.fr/ad/jouets/1?a="><script>',
    );

    expect(html).toContain(
      '&lt;img src=x onerror="alert(1)"&gt;<br/>A &amp; B',
    );
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script>");
  });
});
