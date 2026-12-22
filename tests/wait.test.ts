import { describe, expect, it } from "vitest";
import { waitUntil } from "@/utilities/wait";

describe("waitUntil", () => {
  it("gives up after the last attempt", async () => {
    let checks = 0;
    const isReady = () => ++checks > 10;

    expect(
      await waitUntil(isReady, { delay: 0, interval: 0, attempts: 3 }),
    ).toBe(false);
    expect(checks).toBe(3);
  });
});
