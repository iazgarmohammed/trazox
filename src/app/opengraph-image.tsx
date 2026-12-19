import { ogSize, renderOgImage } from "@/lib/og-image";

export const alt = "TRAZOX: Learn. Practice. Master the Markets.";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage();
}