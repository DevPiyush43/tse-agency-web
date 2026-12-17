import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { ComponentPropsWithoutRef } from "react";
import { insights, getInsightBySlug } from "@/content/insights";
import { formatDateIN } from "@/lib/format";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { DiscussButton } from "@/components/DiscussButton";

interface InsightArticlePageProps {
  params: Promise<{ slug: string }>;
}

const mdxComponents = {
  h2: (props: ComponentPropsWithoutRef<"h2">) => (
    <h2
      className="mt-10 mb-3 font-serif text-[28px] font-semibold leading-snug text-ink"
      {...props}
    />
  ),
  h3: (props: ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-8 mb-2.5 font-serif text-[22px] font-semibold leading-snug text-ink"
      {...props}
    />
  ),
  p: (props: ComponentPropsWithoutRef<"p">) => (
    <p
      className="mb-4 text-[16px] leading-[1.75] text-ink-muted"
      {...props}
    />
  ),
  ul: (props: ComponentPropsWithoutRef<"ul">) => (
    <ul
      className="mb-5 list-disc space-y-2 pl-6 text-[15.5px] leading-relaxed text-ink-muted"
      {...props}
    />
  ),
  ol: (props: ComponentPropsWithoutRef<"ol">) => (
    <ol
      className="mb-5 list-decimal space-y-2 pl-6 text-[15.5px] leading-relaxed text-ink-muted"
      {...props}
    />
  ),
  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-ink" {...props} />
  ),
  blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote
      className="my-6 rounded-r-xl border-l-2 border-maroon bg-peach/60 px-5 py-4 text-[15px] italic text-ink dark:border-amberwarm"
      {...props}
    />
  ),
};

export async function generateStaticParams() {
  return insights.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: InsightArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      type: "article",
      publishedTime: article.date,
      title: article.title,
      description: article.excerpt,
    },
  };
}

export default async function InsightArticlePage({
  params,
}: InsightArticlePageProps) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);

  if (!article) {
    notFound();
  }

  return (
    <article className="bg-cream py-12 sm:py-16">
      <div className="container-tse">
        <div className="mx-auto max-w-3xl">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: article.title },
            ]}
          />

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
            <Eyebrow>{article.category}</Eyebrow>
            <span aria-hidden="true">·</span>
            <span>{formatDateIN(article.date)}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>

          <h1 className="mt-4 font-serif text-[36px] font-semibold leading-[1.12] text-ink sm:text-[46px]">
            {article.title}
          </h1>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-muted">
            {article.excerpt}
          </p>

          <div className="mt-8 border-t border-warm-divider pt-8">
            <MDXRemote source={article.body} components={mdxComponents} />
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-warm-divider pt-8">
            <Link
              href="/insights"
              className="text-sm font-semibold text-maroon hover:text-maroon-dark dark:text-amberwarm"
            >
              ← Back to All Insights
            </Link>
            <DiscussButton
              label="Discuss a Project"
              source={`Insight Article – ${article.title}`}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
