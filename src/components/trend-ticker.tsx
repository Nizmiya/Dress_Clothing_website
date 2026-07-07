import { TrendingUp } from "lucide-react";
import { trendItems } from "@/lib/data";

export function TrendTicker() {
  const items = [...trendItems, ...trendItems];

  return (
    <div className="border-y border-border/60 bg-primary overflow-hidden">
      <div className="flex items-stretch min-h-[36px] sm:min-h-0">
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 bg-accent px-2.5 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-foreground">
          <TrendingUp className="size-3 sm:size-3.5 shrink-0" />
          <span className="hidden min-[400px]:inline">Live </span>Trends
        </div>
        <div className="overflow-hidden flex-1 flex items-center">
          <div className="animate-marquee flex whitespace-nowrap">
            {items.map((item, i) => (
              <span
                key={i}
                className="inline-flex items-center px-4 sm:px-8 text-xs sm:text-sm text-primary-foreground/90"
              >
                {item}
                <span className="mx-3 sm:mx-4 text-accent">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
