import { toPng } from "html-to-image";

export function toFileName(heroName: string) {
  const slug = heroName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${slug || "hero"}.png`;
}

export async function downloadCardPng(card: HTMLElement, fileName: string) {
  const dataUrl = await toPng(card, { pixelRatio: 2 });
  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = fileName;
  link.click();
}
