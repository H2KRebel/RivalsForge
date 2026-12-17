import { toPng } from "html-to-image";

/** "Night Glass!" becomes "night-glass.png". A blank name gives "hero.png". */
export function toFileName(heroName: string) {
  const slug = heroName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug || "hero"}.png`;
}

/**
 * Draws the card into a PNG at twice its on-screen size (sharp on high-DPI
 * screens) and downloads it.
 */
export async function downloadCardPng(card: HTMLElement, fileName: string) {
  const dataUrl = await toPng(card, { pixelRatio: 2 });
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
}
