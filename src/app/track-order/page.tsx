"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Search, Package } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useOrders } from "@/context/order-context";
import type { Order, OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-muted text-muted-foreground",
  confirmed: "bg-secondary text-secondary-foreground",
  processing: "bg-accent/20 text-accent-foreground",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function TrackOrderPage() {
  const { trackOrder } = useOrders();
  const [orderId, setOrderId] = useState("");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState<Order | null | undefined>(undefined);
  const [searched, setSearched] = useState(false);

  function handleTrack(e: React.FormEvent) {
    e.preventDefault();
    setSearched(true);
    const found = trackOrder(orderId.trim(), email.trim());
    setResult(found ?? null);
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="font-serif text-3xl font-light tracking-wide">Track Order</h1>
          <p className="text-muted-foreground mt-2">
            Enter your order ID and email to check your delivery status
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Search className="size-5" />
              Find Your Order
            </CardTitle>
            <CardDescription>
              You can find your order ID in your confirmation email
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="orderId" className="text-sm font-medium">
                  Order ID
                </label>
                <Input
                  id="orderId"
                  placeholder="e.g. NZ-XXXXX"
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" variant="gold" className="w-full">
                Track Order
              </Button>
            </form>
          </CardContent>
        </Card>

        {searched && result === null && (
          <div className="mt-8 text-center py-8">
            <Package className="size-12 mx-auto text-muted-foreground/40 mb-4" />
            <p className="text-muted-foreground">
              No order found with that ID and email. Please check your details and try again.
            </p>
          </div>
        )}

        {result && (
          <Card className="mt-8">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-lg">{result.id}</CardTitle>
                <Badge
                  className={cn("capitalize", statusColors[result.status])}
                >
                  {result.status}
                </Badge>
              </div>
              <CardDescription>
                Ordered on{" "}
                {new Date(result.createdAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {result.items.map((item) => (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-3 items-center"
                  >
                    <div className="relative size-14 rounded-md overflow-hidden bg-muted shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="56px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-medium">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>${result.total.toFixed(2)}</span>
              </div>
              <Button asChild variant="outline" className="w-full">
                <Link href={`/orders/${result.id}`}>View Full Details</Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
      <Footer />
    </>
  );
}
