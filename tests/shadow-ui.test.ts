import { describe, expect, it } from "vitest";
import { h } from "vue";
import { ContentScriptContext } from "wxt/utils/content-script-context";
import { setupShadowUi } from "@/utilities/shadow-ui";

describe("setupShadowUi", () => {
  it("does not give the buttons to the scripts of the page", async () => {
    await setupShadowUi(new ContentScriptContext("test"), {
      render: () => h("button", "Ajouter ce profil"),
    });

    const host = document.querySelector("mini-train-store-ui");
    expect(host).not.toBeNull();
    expect(host?.shadowRoot).toBeNull();
  });
});
