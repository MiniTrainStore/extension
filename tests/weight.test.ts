import { describe, expect, it } from "vitest";
import { getWeightFromProduct } from "@/utilities/weight";
import { CombinedProduct } from "@/utilities/settings";

function weigh(description: string) {
  return getWeightFromProduct({
    identifier: "1",
    detail: { description, photos: [], scrapedAt: "" },
  } as unknown as CombinedProduct)?.weight;
}

describe("getWeightFromProduct", () => {
  it.each([
    ["Masse : 31 g", 0.031],
    ["Locomotive Jouef.\nTrès bon état.\nPoids: 450 gr", 0.45],
    ["Locomotive\r\n\r\n  Poids : 0,45 kg\r\nEnvoi soigné", 0.45],
    ["Wagon\nmasse = 31,5 grammes.", 0.0315],
    ["Coffret\nPoids\n1.2 kgs", 1.2],
    ["Wagon\n- Poids : 31 g", 0.031],
    ["Wagon\n• Masse : 31 g", 0.031],
    ["Coffret\nPoids : 1 250 g", 1.25],
    ["Coffret\nPoids : 1\u202f250 g", 1.25],
  ])("reads %j", (description, weight) => {
    expect(weigh(description)).toBeCloseTo(weight);
  });

  it.each(["Locomotive sans indication", "Masse : 31 cm", "Contrepoids : 3 g"])(
    "ignores %j",
    (description) => {
      expect(weigh(description)).toBeUndefined();
    },
  );
});
