"use client";

import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";

const navLinks = [
  { label: "New Arrivals", href: "/#new" },
  { label: "Dresses", href: "/#shop" },
  { label: "Occasions", href: "/#occasions" },
  { label: "Style Stories", href: "/#stories" },
  { label: "Sale", href: "/#sale" },
];

const occasions = [
  "Wedding Guest",
  "Cocktail Hour",
  "Office Chic",
  "Vacation Mode",
];

export function Header() {
  const { user } = useAuth();
  const { totalItems } = useCart();

  return (
    <>
      <div className="gradient-plum text-primary-foreground text-center text-[10px] sm:text-xs tracking-wide sm:tracking-widest uppercase py-2 px-3 sm:px-4 leading-relaxed">
        <span className="sm:hidden">
          Free shipping $75+ · Code{" "}
          <span className="font-semibold text-accent">NZ20</span> — 20% off
        </span>
        <span className="hidden sm:inline">
          Free shipping on orders over $75 · Use code{" "}
          <span className="font-semibold text-accent">NZ20</span> for 20% off
          your first order
        </span>
      </div>

      <header className="glass-nav sticky top-0 z-50 border-b border-border/50">
        <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-8 min-w-0">
            <Sheet>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[min(100vw-2rem,20rem)] p-0">
                <SheetHeader className="px-4 pt-6 pb-2">
                  <SheetTitle className="font-serif text-2xl tracking-wide">
                    NZ
                  </SheetTitle>
                </SheetHeader>
                <nav className="flex flex-col gap-0.5 px-3 pb-6 overflow-y-auto max-h-[calc(100vh-5rem)]">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Separator className="my-3" />
                  <p className="px-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Shop by Occasion
                  </p>
                  {occasions.map((item) => (
                    <Link
                      key={item}
                      href="/#occasions"
                      className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  ))}
                  <Separator className="my-3" />
                  <Link
                    href={user ? "/account" : "/login"}
                    className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    {user ? "My Account" : "Sign In"}
                  </Link>
                  <Link
                    href="/cart"
                    className="rounded-md px-3 py-2.5 text-sm font-medium hover:bg-muted transition-colors"
                  >
                    Cart {totalItems > 0 && `(${totalItems})`}
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>

            <Link href="/" className="group flex items-center shrink-0">
              <span className="font-serif text-xl sm:text-2xl lg:text-3xl font-light tracking-[0.15em] sm:tracking-[0.2em] text-primary">
                NZ
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-0.5 sm:gap-2 shrink-0">
            <Button variant="ghost" size="icon" className="size-9 sm:size-10" aria-label="Search">
              <Search className="size-4 sm:size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex size-9 sm:size-10"
              aria-label={user ? "My Account" : "Sign In"}
              asChild
            >
              <Link href={user ? "/account" : "/login"}>
                <User className="size-5" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:inline-flex size-9 sm:size-10"
              aria-label="Wishlist"
            >
              <Heart className="size-4 sm:size-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative size-9 sm:size-10"
              aria-label="Cart"
              asChild
            >
              <Link href="/cart">
                <ShoppingBag className="size-4 sm:size-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-foreground">
                    {totalItems}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
      </header>
    </>
  );
}
