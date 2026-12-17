import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "lz-string";
import { heroDraftSchema, type Ability, type Hero } from "@/domain/hero/schema";

// Share links look like https://…/#hero=<compressed hero>. The part after #
// never reaches a server, so the page can stay a static file.
const PREFIX = "#hero=";

const withoutImage = (ability: Ability): Ability => ({
  ...ability,
  image: null,
});

// Uploaded images are left out: as text they'd make the link far too long.
export function encodeHero(hero: Hero): string {
  const textOnly: Hero = {
    ...hero,
    artwork: null,
    abilities: hero.abilities.map(withoutImage),
    ultimate: withoutImage(hero.ultimate),
  };
  return compressToEncodedURIComponent(JSON.stringify(textOnly));
}

// Anyone can edit a link, so its hero is checked like any outside data.
export function decodeHero(code: string): Hero | null {
  try {
    const json = decompressFromEncodedURIComponent(code);
    const result = heroDraftSchema.safeParse(JSON.parse(json));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}

export function createShareUrl(hero: Hero, pageUrl: string): string {
  const url = new URL(pageUrl);
  url.hash = "";
  return `${url.href}${PREFIX}${encodeHero(hero)}`;
}

// Reads a shared hero from the address bar, then takes it out of the URL so a
// reload shows the saved draft (with any edits) instead of the original link.
export function takeSharedHero(): Hero | null {
  const { hash, pathname, search } = window.location;
  if (!hash.startsWith(PREFIX)) return null;

  window.history.replaceState(null, "", pathname + search);
  return decodeHero(hash.slice(PREFIX.length));
}
