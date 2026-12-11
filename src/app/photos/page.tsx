import type { Metadata } from "next";
import Image from "next/image";
import { PROJECTS } from "@/data/site-data";

export const metadata: Metadata = {
  title: "Photos & Gallery",
  description: "Explore real residential, kitchen, salon, and studio photographs by Gray Ladder Interior in Lucknow.",
};

export default function PhotosPage() {
  return (
    <div className="py-16 bg-[var(--bg-offwhite)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent-brass)]">
            Visual Archive
          </span>
          <h1 className="font-editorial text-4xl sm:text-5xl font-semibold">
            Project Photography Gallery
          </h1>
          <p className="text-sm text-[var(--text-ladder-grey)]">
            Unfiltered views of our Lucknow kitchens, master bedrooms, salons, and consultation studio.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((item) => (
            <figure
              key={item.slug}
              className="group overflow-hidden rounded-2xl border border-[var(--border-stone)] bg-[var(--bg-stone)]/35"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <figcaption className="p-4 flex items-center justify-between text-xs">
                <span className="font-semibold text-[var(--text-charcoal)]">{item.title}</span>
                <span className="text-[var(--text-ladder-grey)]">{item.locality}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </div>
  );
}
