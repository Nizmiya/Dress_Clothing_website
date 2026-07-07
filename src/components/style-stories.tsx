import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { styleStories } from "@/lib/data";

export function StyleStories() {
  return (
    <section id="stories" className="py-10 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4 mb-6 sm:mb-10">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-1.5 sm:mb-2">
              The Journal
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-primary">
              Style Stories
            </h2>
          </div>
          <Link
            href="#"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent transition-colors shrink-0"
          >
            Read all stories
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {styleStories.map((story, index) => (
            <Link
              key={story.id}
              href="#"
              className={`group relative overflow-hidden rounded-lg sm:rounded-xl ${
                index === 0 ? "md:col-span-2" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden ${
                  index === 0 ? "aspect-[16/10] sm:aspect-[16/9]" : "aspect-[4/5]"
                }`}
              >
                <Image
                  src={story.image}
                  alt={story.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes={
                    index === 0
                      ? "(max-width: 768px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, 33vw"
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                  <div className="flex items-center gap-2 text-primary-foreground/70 text-[10px] sm:text-xs mb-1.5 sm:mb-2">
                    <Clock className="size-3" />
                    {story.readTime}
                  </div>
                  <h3
                    className={`font-serif text-primary-foreground mb-1 sm:mb-2 ${
                      index === 0 ? "text-xl sm:text-2xl lg:text-3xl" : "text-lg sm:text-xl"
                    }`}
                  >
                    {story.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-primary-foreground/80 line-clamp-2 max-w-lg">
                    {story.excerpt}
                  </p>
                  <span className="mt-2 sm:mt-3 inline-flex items-center gap-1 text-xs sm:text-sm text-accent opacity-100 sm:opacity-0 translate-y-0 sm:translate-y-2 transition-all duration-300 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
                    Read more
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
