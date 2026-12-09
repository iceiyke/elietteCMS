/**
 * Optimizes remote Unsplash image URLs for fast loading on constrained
 * and high-latency mobile/broadband networks (WebP format + right-sized width).
 */
export function optimizeImageUrl(
  rawUrl: string,
  targetWidth = 800,
  quality = 75
): string {
  if (!rawUrl) return rawUrl;
  if (!rawUrl.includes("images.unsplash.com")) return rawUrl;

  try {
    const parsed = new URL(rawUrl);
    parsed.searchParams.set("auto", "format");
    parsed.searchParams.set("fit", "crop");
    parsed.searchParams.set("fm", "webp");
    parsed.searchParams.set("w", String(targetWidth));
    parsed.searchParams.set("q", String(quality));
    return parsed.toString();
  } catch {
    return rawUrl;
  }
}
