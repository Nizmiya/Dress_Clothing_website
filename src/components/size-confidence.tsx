import { Ruler, MessageCircle, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Priya M.",
    size: "Wore M · 5'6\" · 34-28-38",
    text: "The wrap dress fits like it was tailored for me. Fabric quality is incredible for the price.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    size: "Wore S · 5'4\" · 32-26-35",
    text: "Finally a brand that shows real measurements in reviews. Ordered my usual size — perfect fit.",
    rating: 5,
  },
  {
    name: "Ananya R.",
    size: "Wore L · 5'8\" · 38-32-40",
    text: "Wore the floral maxi to a wedding and got so many compliments. True to size!",
    rating: 5,
  },
];

export function SizeConfidence() {
  return (
    <section className="py-10 sm:py-16 lg:py-24 bg-secondary/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-start lg:items-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent mb-1.5 sm:mb-2">
              Fit Confidence
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-light text-primary text-balance">
              Know your size before you buy
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every review includes the reviewer&apos;s height, measurements, and
              the size they wore — so you can shop with confidence, not guesswork.
            </p>

            <div className="mt-6 sm:mt-8 grid grid-cols-1 min-[400px]:grid-cols-2 gap-3 sm:gap-4">
              <div className="flex gap-3 items-start">
                <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Ruler className="size-4 sm:size-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Detailed Size Guide</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Model specs on every product page
                  </p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <MessageCircle className="size-4 sm:size-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">Fit Expert Chat</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Real stylists, real advice — 24/7
                  </p>
                </div>
              </div>
            </div>

            <Button className="mt-6 sm:mt-8 w-full sm:w-auto" variant="outline">
              View Size Guide
            </Button>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {reviews.map((review) => (
              <Card
                key={review.name}
                className="border-border/40 bg-card/80 backdrop-blur-sm py-3 sm:py-4"
              >
                <CardContent className="px-4 sm:px-5">
                  <div className="flex items-center justify-between gap-2 mb-1.5 sm:mb-2">
                    <p className="font-medium text-sm">{review.name}</p>
                    <div className="flex gap-0.5 shrink-0">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="size-2.5 sm:size-3 fill-accent text-accent"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-xs text-accent font-medium mb-1.5 sm:mb-2 break-words">
                    {review.size}
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
