import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EntryRow, PageIntro } from "@/components/ui";
import { categorySlug, writingCategories } from "@/data/site";
import { formatDate, getArticles } from "@/lib/content";

type Props = { params: Promise<{ category: string }> };

const intros: Record<string, string> = {
  Sustainability: "How economies, companies and people can live within planetary limits — and what that takes in practice.",
  "Climate Innovation": "Technologies and business models for decarbonisation, and the systems they have to fit into.",
  Economics: "Money, markets, resources and development, read as systems.",
  "Circular Economy": "Designing waste out of materials, products and business models.",
  Technology: "Engineering, AI and automation — what they change and what they don't.",
  Mindfulness: "Attention, meditation and the practice of noticing.",
  Philosophy: "Old questions about how to live, asked again.",
  Psychology: "Behaviour, motivation and the mind behind our choices.",
  "Conscious Living": "Slower, more deliberate ways of living and consuming.",
  "Society and Cities": "Cities, institutions and the everyday systems we share.",
};

export const dynamicParams = false;

function published() {
  return getArticles("en");
}

export function generateStaticParams() {
  const used = new Set(published().map((a) => a.category));
  return writingCategories.filter((c) => used.has(c)).map((c) => ({ category: categorySlug(c) }));
}

function resolve(slug: string) {
  return writingCategories.find((c) => categorySlug(c) === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const name = resolve(category);
  if (!name) return {};
  return {
    title: `${name} — Writing`,
    description: intros[name],
    alternates: { canonical: `/writing/category/${category}` },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const name = resolve(category);
  if (!name) notFound();
  const articles = published().filter((a) => a.category === name);
  if (!articles.length) notFound();

  return (
    <>
      <PageIntro label="Writing · Category" title={name} intro={intros[name]} />
      <section className="container-shell border-t border-ink">
        {articles.map((a) => (
          <EntryRow
            key={a.slug}
            headingLevel={2}
            href={`/writing/${a.slug}`}
            meta={
              <>
                <time dateTime={a.date}>{formatDate(a.date)}</time>
                <span>{a.readingMinutes} min read</span>
              </>
            }
            title={a.title}
            excerpt={a.subtitle ?? a.excerpt}
          />
        ))}
      </section>
    </>
  );
}
