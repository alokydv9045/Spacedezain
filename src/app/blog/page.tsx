import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Blog & Design Ideas",
  description: "Cost guides, Vastu tips, and interior design inspiration for Lucknow homes and commercial spaces.",
};

export default function BlogPage() {
  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Journal & Guides
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Lucknow Interior Cost Guides & Ideas
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/35 overflow-hidden hover:shadow-md transition-all"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 space-y-3">
                <p className="text-xs font-semibold text-[var(--accent-brass)]">
                  {post.category} · {post.readTime}
                </p>
                <h2 className="font-editorial text-2xl font-semibold group-hover:text-[var(--accent-brass)] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-[var(--text-ladder-grey)]">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
