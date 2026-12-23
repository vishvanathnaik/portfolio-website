import { ogImage, ogSize } from "@/lib/og";

export const alt = "Vishvanath Naik — I find the step that’s holding everything up";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Operations, programs and supply chain. Berlin.", title: "I find the step that’s holding everything up." });
}
