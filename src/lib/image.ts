export const IMAGE_TYPES = "image/png,image/jpeg,image/webp,image/gif";

/**
 * Shrinks an uploaded image so its longest side is at most `maxSize` pixels,
 * and returns it as a data URL. Small images keep drafts within the browser's
 * storage limit and keep the editor fast.
 */
export async function resizeImage(file: File, maxSize: number) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not supported");
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  // WebP keeps transparency and is small. Browsers that can't encode it
  // return a PNG instead.
  return canvas.toDataURL("image/webp", 0.85);
}
