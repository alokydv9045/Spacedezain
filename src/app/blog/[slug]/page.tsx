import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { BLOG_POSTS } from "@/data/site-data";
import { ServiceQuoteButton } from "@/components/shared/service-quote-button";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/utils";

export function generateStaticParams() {
  return BLOG_POSTS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      url: `${SITE_CONFIG.url}/blog/${post.slug}`,
      images: [{ url: post.image, alt: post.title }],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((b) => b.slug === slug);
  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: `${SITE_CONFIG.url}${post.image}`,
        author: { "@id": `${SITE_CONFIG.url}/#business` },
        publisher: { "@id": `${SITE_CONFIG.url}/#business` },
        mainEntityOfPage: `${SITE_CONFIG.url}/blog/${post.slug}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.url}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${SITE_CONFIG.url}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <article className="py-16 bg-[var(--bg-offwhite)]">
      <JsonLd data={articleSchema} />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[var(--accent-brass)]">
            {post.category} · {post.date} · {post.readTime}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold text-[var(--text-charcoal)]">
            {post.title}
          </h1>
          <p className="text-base text-[var(--text-ladder-grey)]">{post.excerpt}</p>
        </div>

        <div className="relative h-80 sm:h-[420px] overflow-hidden rounded-3xl border border-[var(--border-stone)]">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/50 p-6 sm:p-8 space-y-4">
          <h2 className="font-editorial text-2xl font-semibold">Key Takeaways</h2>
          <ul className="space-y-3">
            {post.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-[var(--text-charcoal)]">
                <CheckCircle2 className="h-4 w-4 text-[var(--accent-sage)] shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <ServiceQuoteButton label="Discuss Your Lucknow Project" context={`Blog: ${post.title}`} />
      </div>
    </article>
  );
}
