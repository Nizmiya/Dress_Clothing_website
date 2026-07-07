"use client";

import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const categories = ["All", "Dresses", "Sets", "Skirts", "Resort", "Bottoms"];

export function ProductGrid() {
  return (
    <section id="shop" className="py-10 sm:py-16 lg:py-24 bg-muted/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6 sm:mb-10">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-1.5 sm:mb-2">
            New & Noteworthy
          </p>
          <h2
            id="new"
            className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-primary"
          >
            This Week&apos;s Edit
          </h2>
          <p className="mt-1.5 sm:mt-2 text-sm sm:text-base text-muted-foreground max-w-md mx-auto px-2">
            Handpicked pieces our stylists are loving right now.
          </p>
        </div>

        <Tabs defaultValue="All" className="w-full">
          <div className="-mx-4 sm:mx-0 mb-6 sm:mb-8 overflow-x-auto scrollbar-hide px-4 sm:px-0">
            <TabsList className="bg-background border border-border/60 h-auto inline-flex w-max min-w-full sm:min-w-0 sm:w-auto flex-nowrap sm:flex-wrap justify-start sm:justify-center gap-0.5 p-1">
              {categories.map((cat) => (
                <TabsTrigger
                  key={cat}
                  value={cat}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-3 sm:px-4 text-xs sm:text-sm shrink-0"
                >
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map((cat) => (
            <TabsContent key={cat} value={cat}>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                {products
                  .filter((p) => cat === "All" || p.category === cat)
                  .map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        <div
          id="sale"
          className="mt-10 sm:mt-16 rounded-xl sm:rounded-2xl gradient-plum p-6 sm:p-8 lg:p-12 text-center relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, #faf7f2 1px, transparent 0)`,
                backgroundSize: "24px 24px",
              }}
            />
          </div>
          <div className="relative">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] sm:tracking-[0.3em] text-accent mb-2 sm:mb-3">
              Limited Time
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-primary-foreground font-light mb-2 sm:mb-3">
              End of Season Sale
            </h3>
            <p className="text-sm sm:text-base text-primary-foreground/70 mb-5 sm:mb-6 max-w-md mx-auto px-2">
              Up to 40% off select styles. Pieces selling fast — don&apos;t wait.
            </p>
            <a
              href="#shop"
              className="inline-flex h-11 sm:h-12 w-full sm:w-auto items-center justify-center rounded-md gradient-gold px-6 sm:px-8 text-sm font-semibold text-foreground hover:opacity-90 transition-opacity max-w-xs mx-auto sm:max-w-none"
            >
              Shop the Sale
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
