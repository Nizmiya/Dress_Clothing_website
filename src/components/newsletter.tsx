"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-10 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl border border-border/60 bg-card px-4 py-8 sm:px-12 sm:py-16 text-center">
          <div className="absolute -top-24 -right-24 size-48 rounded-full bg-accent/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 size-48 rounded-full bg-primary/5 blur-3xl" />

          <div className="relative max-w-lg mx-auto">
            <div className="inline-flex size-10 sm:size-12 items-center justify-center rounded-full bg-secondary mb-4 sm:mb-6">
              <Mail className="size-4 sm:size-5 text-primary" />
            </div>

            <h2 className="font-serif text-xl sm:text-2xl lg:text-3xl font-light text-primary">
              Join the NZ circle
            </h2>
            <p className="mt-2 sm:mt-3 text-muted-foreground text-sm sm:text-base px-2">
              Early access to new drops, styling tips, and exclusive offers —
              delivered to your inbox.
            </p>

            {submitted ? (
              <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 text-primary text-sm sm:text-base px-2">
                <Check className="size-5 text-accent shrink-0" />
                <span className="font-medium text-center">
                  Welcome! Check your inbox for 20% off.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 sm:mt-8 flex flex-col gap-3 max-w-md mx-auto w-full"
              >
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full h-11 sm:h-12 bg-background text-base"
                />
                <Button type="submit" variant="gold" size="lg" className="w-full">
                  Subscribe
                </Button>
              </form>
            )}

            <p className="mt-3 sm:mt-4 text-[10px] sm:text-xs text-muted-foreground">
              No spam, ever. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
