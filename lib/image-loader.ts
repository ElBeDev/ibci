"use client";

/*
  Resizes through Unsplash's own CDN instead of /_next/image. Vercel's image
  optimizer has a monthly quota and answers 402 once it runs out, which left
  the site without photos. Every photo in lib/images.ts is an Unsplash URL; any
  other source is returned untouched.
*/
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (!src.startsWith("https://images.unsplash.com/")) return src;
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  return url.toString();
}
