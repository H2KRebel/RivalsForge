import { compressToEncodedURIComponent } from "lz-string";
import { afterEach, describe, expect, it } from "vitest";
import { createEmptyHero, type Hero } from "@/domain/hero/schema";
import {
  createShareUrl,
  decodeHero,
  encodeHero,
  takeSharedHero,
} from "./shareLink";

const IMAGE = "data:image/webp;base64,AAAA";

function heroWithImages(): Hero {
  const hero = createEmptyHero();
  hero.name = "Nightglass";
  hero.artwork = IMAGE;
  hero.abilities[0].image = IMAGE;
  hero.ultimate.image = IMAGE;
  return hero;
}

describe("share links", () => {
  afterEach(() => {
    window.history.replaceState(null, "", "/");
  });

  it("round-trips a hero, leaving out uploaded images", () => {
    const decoded = decodeHero(encodeHero(heroWithImages()));

    expect(decoded?.name).toBe("Nightglass");
    expect(decoded?.artwork).toBe(null);
    expect(decoded?.abilities[0].image).toBe(null);
    expect(decoded?.ultimate.image).toBe(null);
  });

  it("rejects links that aren't a valid hero", () => {
    expect(decodeHero("not a real code")).toBe(null);
    expect(
      decodeHero(compressToEncodedURIComponent(JSON.stringify({ name: 42 }))),
    ).toBe(null);
  });

  it("builds the link on the current page, replacing any old one", () => {
    const url = createShareUrl(
      createEmptyHero(),
      "https://example.com/?x=1#hero=old",
    );

    expect(url.startsWith("https://example.com/?x=1#hero=")).toBe(true);
    expect(url).not.toContain("old");
  });

  it("reads a shared hero from the address bar, then clears it", () => {
    window.history.replaceState(
      null,
      "",
      `/#hero=${encodeHero(heroWithImages())}`,
    );

    expect(takeSharedHero()?.name).toBe("Nightglass");
    expect(window.location.hash).toBe("");
    expect(takeSharedHero()).toBe(null);
  });
});
