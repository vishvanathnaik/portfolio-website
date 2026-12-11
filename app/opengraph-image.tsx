import { ogImage, ogSize } from "@/lib/og";

export const alt = "Vishvanath Naik — Exploring sustainability, technology and the systems that shape our world";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Berlin · Writing & work", title: "Exploring sustainability, technology and the systems that shape our world." });
}
