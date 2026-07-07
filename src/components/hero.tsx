import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section className="gradient-hero relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #4a1942 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:gap-8 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-24">
        {/* Image first on mobile for visual impact */}
        <div className="relative order-1 lg:order-2 mx-auto w-full max-w-md sm:max-w-none lg:max-w-full">
          <div className="relative aspect-[4/5] max-h-[70vh] sm:max-h-none overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl shadow-primary/10">
            <Image
              src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80"
              alt="Featured silk wrap dress"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-3 -left-2 sm:-bottom-6 sm:-left-6 w-28 sm:w-40 md:w-48 overflow-hidden rounded-lg sm:rounded-xl border-2 sm:border-4 border-background shadow-xl">
            <div className="relative aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80"
                alt="Cocktail collection preview"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
          </div>

          <div className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 rounded-lg sm:rounded-xl bg-card border border-border/60 px-3 py-2 sm:px-4 sm:py-3 shadow-lg">
            <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
              Trending now
            </p>
            <p className="font-serif text-base sm:text-lg text-primary">Silk Midi</p>
            <p className="text-xs sm:text-sm font-medium text-accent">from $89</p>
          </div>
        </div>

        <div className="flex flex-col justify-center order-2 lg:order-1">
          <Badge variant="gold" className="mb-4 sm:mb-6 w-fit gap-1.5 px-3 py-1 text-xs sm:text-sm">
            <Sparkles className="size-3" />
            Spring Collection 2026
          </Badge>

          <h1 className="font-serif text-3xl font-light leading-[1.1] tracking-tight text-primary min-[400px]:text-4xl sm:text-5xl lg:text-6xl text-balance">
            Dress the moment,
            <br />
            <span className="italic text-accent">own the story</span>
          </h1>

          <p className="mt-4 sm:mt-6 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            Curated occasion wear for the modern woman. From golden-hour
            cocktails to garden weddings — discover pieces that move with you.
          </p>

          <div className="mt-6 sm:mt-8 flex flex-col min-[480px]:flex-row gap-3">
            <Button size="lg" className="w-full min-[480px]:w-auto" asChild>
              <Link href="#shop">
                Shop New Arrivals
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full min-[480px]:w-auto" asChild>
              <Link href="#occasions">Explore Occasions</Link>
            </Button>
          </div>

          <div className="mt-8 sm:mt-10 grid grid-cols-2 sm:flex sm:items-center gap-4 sm:gap-8 border-t border-border/60 pt-6 sm:pt-8">
            <div>
              <p className="font-serif text-xl sm:text-2xl font-light text-primary">2.4k+</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
                Happy customers
              </p>
            </div>
            <div className="hidden sm:block h-8 w-px bg-border" />
            <div>
              <p className="font-serif text-xl sm:text-2xl font-light text-primary">4.8★</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
                Average rating
              </p>
            </div>
            <div className="hidden sm:block h-8 w-px bg-border" />
            <div className="col-span-2 sm:col-span-1 border-t border-border/40 pt-4 sm:border-0 sm:pt-0">
              <p className="font-serif text-xl sm:text-2xl font-light text-primary">48hr</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">
                Express delivery
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
