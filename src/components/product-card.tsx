"use client";

import Image from "next/image";
import { useState } from "react";
import { Check, Heart, ShoppingBag, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/data";
import { useCart } from "@/context/cart-context";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const { addToCart } = useCart();

  const badgeVariant =
    product.badge === "Sale"
      ? "sale"
      : product.badge === "New" || product.badge === "Trending"
        ? "gold"
        : "secondary";

  function handleAddToCart() {
    addToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <article
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden rounded-lg sm:rounded-xl bg-muted">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className={cn(
            "object-cover product-image-transition",
            isHovered ? "opacity-0 scale-105" : "opacity-100 scale-100"
          )}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        <Image
          src={product.hoverImage}
          alt={`${product.name} alternate view`}
          fill
          className={cn(
            "object-cover product-image-transition",
            isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
          )}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />

        {product.badge && (
          <Badge
            variant={badgeVariant}
            className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 text-[10px] sm:text-xs px-2 py-0"
          >
            {product.badge}
          </Badge>
        )}

        <button
          onClick={() => setIsWishlisted(!isWishlisted)}
          className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 flex size-8 sm:size-9 items-center justify-center rounded-full bg-background/80 backdrop-blur-sm transition-all hover:bg-background active:scale-95"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={cn(
              "size-3.5 sm:size-4 transition-colors",
              isWishlisted ? "fill-destructive text-destructive" : "text-foreground"
            )}
          />
        </button>

        <div
          className={cn(
            "absolute inset-x-0 bottom-0 flex justify-center p-2 sm:p-4 transition-all duration-300",
            "opacity-100 translate-y-0 sm:opacity-0 sm:translate-y-4",
            isHovered && "sm:opacity-100 sm:translate-y-0",
            "hover-reveal"
          )}
        >
          <Button
            variant="gold"
            size="sm"
            className="w-full max-w-[180px] sm:max-w-[200px] shadow-lg h-8 sm:h-9 text-xs sm:text-sm"
            onClick={handleAddToCart}
          >
            {justAdded ? (
              <>
                <Check className="size-3 sm:size-3.5" />
                Added!
              </>
            ) : (
              <>
                <ShoppingBag className="size-3 sm:size-3.5" />
                Quick Add
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="mt-2 sm:mt-3 space-y-0.5 sm:space-y-1">
        <div className="flex items-center gap-1">
          {product.colors.map((color) => (
            <span
              key={color}
              className="size-2.5 sm:size-3 rounded-full border border-border/60"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>

        <p className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider truncate">
          {product.occasion}
        </p>
        <h3 className="text-xs sm:text-sm font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 sm:gap-1.5">
          <div className="flex items-center gap-0.5">
            <Star className="size-2.5 sm:size-3 fill-accent text-accent" />
            <span className="text-[10px] sm:text-xs font-medium">{product.rating}</span>
          </div>
          <span className="text-[10px] sm:text-xs text-muted-foreground">
            ({product.reviews})
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <span className="text-xs sm:text-sm font-semibold">${product.price}</span>
          {product.originalPrice && (
            <span className="text-xs sm:text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
