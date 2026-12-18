import {
  compressToEncodedURIComponent,
  decompressFromEncodedURIComponent,
} from "lz-string";
import { parseHeroDraft, type Ability, type Hero } from "@/domain/hero/schema";

const PREFIX = "#hero=";

const withoutImage = (ability: Ability): Ability => ({
  ...ability,
  image: null,
});

function encodeHero(hero: Hero): string {
  const textOnly: Hero = {
    ...hero,
    artwork: null,
    abilities: hero.abilities.map(withoutImage),
    ultimate: withoutImage(hero.ultimate),
  };
  return compressToEncodedURIComponent(JSON.stringify(textOnly));
}

function decodeHero(code: string): Hero | null {
  try {
    return parseHeroDraft(JSON.parse(decompressFromEncodedURIComponent(code)));
  } catch {
    return null;
  }
}

export function createShareUrl(hero: Hero, pageUrl: string): string {
  const url = new URL(pageUrl);
  url.hash = "";
  return `${url.href}${PREFIX}${encodeHero(hero)}`;
}

export function takeSharedHero(): Hero | null {
  const { hash, pathname, search } = window.location;
  if (!hash.startsWith(PREFIX)) return null;

  window.history.replaceState(null, "", pathname + search);
  return decodeHero(hash.slice(PREFIX.length));
}
