"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ChevronRight, Package } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { useOrders } from "@/context/order-context";
import type { OrderStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-muted text-muted-foreground",
  confirmed: "bg-secondary text-secondary-foreground",
  processing: "bg-accent/20 text-accent-foreground",
  shipped: "bg-primary/10 text-primary",
  delivered: "bg-green-100 text-green-800",
  cancelled: "bg-destructive/10 text-destructive",
};

export default function OrdersPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { getOrdersByUser } = useOrders();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login?redirect=/orders");
    }
  }, [user, isLoading, router]);

  if (isLoading || !user) {
    return (
      <>
        <Header />
        <main className="min-h-[50vh] flex items-center justify-center">
          <p className="text-muted-foreground">Loading...</p>
        </main>
        <Footer />
      </>
    );
  }

  const orders = getOrdersByUser(user.id);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif text-3xl font-light tracking-wide">Order History</h1>
          <Button asChild variant="outline" size="sm">
            <Link href="/account">Back to Account</Link>
          </Button>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-16">
            <Package className="size-16 mx-auto text-muted-foreground/40 mb-4" />
            <p className="text-lg text-muted-foreground mb-6">No orders yet</p>
            <Button asChild variant="gold">
              <Link href="/#shop">Start Shopping</Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link key={order.id} href={`/orders/${order.id}`}>
                <Card className="py-4 hover:border-primary/30 transition-colors cursor-pointer">
                  <CardContent>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 flex-wrap">
                          <p className="font-medium">{order.id}</p>
                          <Badge
                            className={cn(
                              "capitalize text-xs",
                              statusColors[order.status]
                            )}
                          >
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                          {new Date(order.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </p>
                        <p className="text-sm mt-2">
                          {order.items.length}{" "}
                          {order.items.length === 1 ? "item" : "items"} · $
                          {order.total.toFixed(2)}
                        </p>
                        <div className="flex gap-2 mt-3">
                          {order.items.slice(0, 4).map((item) => (
                            <div
                              key={`${item.productId}-${item.size}`}
                              className="relative size-12 rounded-md overflow-hidden bg-muted"
                            >
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="48px"
                              />
                            </div>
                          ))}
                          {order.items.length > 4 && (
                            <div className="size-12 rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">
                              +{order.items.length - 4}
                            </div>
                          )}
                        </div>
                      </div>
                      <ChevronRight className="size-5 text-muted-foreground shrink-0 mt-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
