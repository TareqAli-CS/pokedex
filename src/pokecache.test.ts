import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("stores and retrieves values", () => {
    const cache = new Cache(1000);

    cache.add("pokemon", { name: "pikachu" });

    const value = cache.get<{ name: string }>("pokemon");

    expect(value).toEqual({ name: "pikachu" });

    cache.stopReapLoop();
  });

  test("returns undefined for missing keys", () => {
    const cache = new Cache(1000);

    expect(cache.get("missing")).toBeUndefined();

    cache.stopReapLoop();
  });

  test("removes expired entries", async () => {
    const cache = new Cache(50);

    cache.add("pokemon", "pikachu");

    // Wait long enough for the reap loop to remove the entry
    await new Promise((resolve) => setTimeout(resolve, 100));

    expect(cache.get("pokemon")).toBeUndefined();

    cache.stopReapLoop();
  });
});
