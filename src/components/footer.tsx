import Link from "next/link";
import { Share2, Globe, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks: Record<string, { label: string; href: string }[]> = {
  Shop: [
    { label: "New Arrivals", href: "/#new" },
    { label: "Dresses", href: "/#shop" },
    { label: "Tops & Blouses", href: "/#shop" },
    { label: "Accessories", href: "/#shop" },
    { label: "Sale", href: "/#sale" },
  ],
  Help: [
    { label: "Size Guide", href: "/#shop" },
    { label: "Shipping & Returns", href: "/#shop" },
    { label: "Track Order", href: "/track-order" },
    { label: "Contact Us", href: "/#shop" },
    { label: "FAQ", href: "/#shop" },
  ],
  About: [
    { label: "Our Story", href: "/#stories" },
    { label: "Sustainability", href: "/#stories" },
    { label: "Careers", href: "/#stories" },
    { label: "Press", href: "/#stories" },
    { label: "Affiliates", href: "/#stories" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          <div className="min-[480px]:col-span-2 lg:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-[0.2em]">
              NZ
            </Link>
            <p className="mt-3 sm:mt-4 text-sm text-primary-foreground/60 leading-relaxed max-w-xs">
              Contemporary occasion wear for women who dress with intention.
              Curated. Confident. Unforgettable.
            </p>
            <div className="mt-5 sm:mt-6 flex gap-3">
              {[Share2, Globe, Heart].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/20 text-primary-foreground/60 hover:text-accent hover:border-accent transition-colors active:scale-95"
                  aria-label="Social link"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 min-[480px]:col-span-2 lg:col-span-3 lg:grid-cols-3 gap-6 sm:gap-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 sm:mb-4">
                  {title}
                </h4>
                <ul className="space-y-2 sm:space-y-2.5">
                  {links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-primary-foreground/60 hover:text-primary-foreground transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="my-6 sm:my-8 bg-primary-foreground/10" />

        <div className="flex flex-col items-center gap-4 text-xs text-primary-foreground/50 text-center sm:flex-row sm:justify-between sm:text-left">
          <p>&copy; 2026 NZ. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Accessibility
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
