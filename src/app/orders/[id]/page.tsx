"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft, MapPin, CreditCard, Truck } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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

const statusSteps: OrderStatus[] = [
  "confirmed",
  "processing",
  "shipped",
  "delivered",
];

export default function OrderDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const { getOrderById } = useOrders();
  const orderId = params.id as string;
  const order = getOrderById(orderId);

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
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

  if (!order || (user && order.userId !== user.id)) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-4xl px-4 py-16 text-center">
          <h1 className="font-serif text-2xl mb-4">Order Not Found</h1>
          <p className="text-muted-foreground mb-6">
            We couldn&apos;t find this order.
          </p>
          <Button asChild variant="gold">
            <Link href="/orders">Back to Orders</Link>
          </Button>
        </main>
        <Footer />
      </>
    );
  }

  const currentStep = statusSteps.indexOf(order.status);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2">
          <Link href="/orders">
            <ArrowLeft className="size-4" />
            Back to Orders
          </Link>
        </Button>

        <div className="flex items-start justify-between gap-4 mb-8 flex-wrap">
          <div>
            <h1 className="font-serif text-3xl font-light tracking-wide">
              Order {order.id}
            </h1>
            <p className="text-muted-foreground mt-1">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
          <Badge
            className={cn("capitalize text-sm px-3 py-1", statusColors[order.status])}
          >
            {order.status}
          </Badge>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Truck className="size-5" />
              Order Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between relative">
              <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
              {statusSteps.map((step, i) => (
                <div key={step} className="flex flex-col items-center relative z-10 flex-1">
                  <div
                    className={cn(
                      "size-8 rounded-full flex items-center justify-center text-xs font-medium border-2",
                      i <= currentStep
                        ? "bg-primary border-primary text-primary-foreground"
                        : "bg-background border-border text-muted-foreground"
                    )}
                  >
                    {i + 1}
                  </div>
                  <p
                    className={cn(
                      "text-xs mt-2 capitalize text-center",
                      i <= currentStep ? "text-foreground" : "text-muted-foreground"
                    )}
                  >
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <MapPin className="size-5" />
                Shipping Address
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <p className="font-medium">{order.shipping.fullName}</p>
              <p>{order.shipping.address}</p>
              <p>
                {order.shipping.city}, {order.shipping.state}{" "}
                {order.shipping.zipCode}
              </p>
              <p>{order.shipping.country}</p>
              <p className="text-muted-foreground mt-2">{order.shipping.phone}</p>
              <p className="text-muted-foreground">{order.shipping.email}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <CreditCard className="size-5" />
                Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p className="capitalize">
                Method:{" "}
                {order.payment.method === "card"
                  ? "Credit/Debit Card"
                  : order.payment.method === "upi"
                    ? "UPI"
                    : "Cash on Delivery"}
              </p>
              {order.payment.cardLast4 && (
                <p>Card ending in •••• {order.payment.cardLast4}</p>
              )}
              <div className="border-t border-border pt-3 mt-3 space-y-1">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${order.subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>
                    {order.shippingCost === 0
                      ? "Free"
                      : `$${order.shippingCost.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax</span>
                  <span>${order.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold pt-2 border-t">
                  <span>Total</span>
                  <span>${order.total.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Items</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {order.items.map((item) => (
              <div
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex gap-4 pb-4 border-b border-border last:border-0 last:pb-0"
              >
                <div className="relative size-20 shrink-0 rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Size: {item.size} · Qty: {item.quantity}
                  </p>
                  <p className="font-medium mt-1">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </>
  );
}
