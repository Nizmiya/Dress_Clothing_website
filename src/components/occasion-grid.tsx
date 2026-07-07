import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { occasions } from "@/lib/data";

export function OccasionGrid() {
  return (
    <section id="occasions" className="py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-1.5 sm:mb-2">
              Curated for you
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-primary text-balance">
              Shop by Occasion
            </h2>
            <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-muted-foreground max-w-lg">
              Every moment deserves the right silhouette. Start with where
              you&apos;re going, not what you&apos;re wearing.
            </p>
          </div>
          <Link
            href="#shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors shrink-0"
          >
            View all collections
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {occasions.map((occasion, index) => (
            <Link
              key={occasion.id}
              href={occasion.href}
              className={`group relative overflow-hidden rounded-lg sm:rounded-xl ${
                index === 0
                  ? "min-[480px]:col-span-2 lg:row-span-2"
                  : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  index === 0
                    ? "aspect-[16/9] sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[420px]"
                    : "aspect-[4/5] sm:aspect-[3/4]"
                }`}
              >
                <Image
                  src={occasion.image}
                  alt={occasion.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 1024px) 50vw, 25vw"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6">
                  <p className="text-[10px] sm:text-xs text-primary-foreground/70 uppercase tracking-wider mb-0.5 sm:mb-1 line-clamp-1">
                    {occasion.subtitle}
                  </p>
                  <h3
                    className={`font-serif text-primary-foreground ${
                      index === 0
                        ? "text-xl sm:text-2xl lg:text-3xl"
                        : "text-base sm:text-lg lg:text-xl"
                    }`}
                  >
                    {occasion.title}
                  </h3>
                  <span className="mt-1.5 sm:mt-2 inline-flex items-center gap-1 text-xs sm:text-sm text-accent opacity-100 sm:opacity-0 translate-y-0 sm:translate-y-2 transition-all duration-300 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
                    Shop now
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
