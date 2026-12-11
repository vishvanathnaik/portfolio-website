import { ogImage, ogSize } from "@/lib/og";
import { getWork, getWorkItem } from "@/lib/content";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Vishvanath Naik";

export function generateStaticParams() {
  return getWork().map((w) => ({ slug: w.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWorkItem(slug);
  return ogImage({ eyebrow: item?.kind ?? "Work", title: item?.title ?? "Work" });
}
