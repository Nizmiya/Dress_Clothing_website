"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { CheckCircle, Package } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useOrders } from "@/context/order-context";

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.id as string;
  const { getOrderById } = useOrders();
  const order = getOrderById(orderId);

  return (
    <>
      <Header />
      <main className="mx-auto max-w-lg px-4 py-16 sm:px-6 text-center">
        <CheckCircle className="size-16 mx-auto text-green-600 mb-6" />
        <h1 className="font-serif text-3xl font-light tracking-wide mb-2">
          Thank You!
        </h1>
        <p className="text-muted-foreground mb-8">
          Your order has been placed successfully.
        </p>

        {order ? (
          <Card className="text-left mb-8">
            <CardHeader>
              <CardTitle className="text-lg">Order Details</CardTitle>
              <CardDescription>Order ID: {order.id}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total</span>
                <span className="font-semibold">${order.total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Payment</span>
                <span className="capitalize">
                  {order.payment.method === "cod"
                    ? "Cash on Delivery"
                    : order.payment.method === "upi"
                      ? "UPI"
                      : "Card"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="capitalize text-primary font-medium">
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Items</span>
                <span>{order.items.length}</span>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="text-left mb-8">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                Order ID: <span className="font-medium text-foreground">{orderId}</span>
              </p>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {order && (
            <Button asChild variant="gold">
              <Link href={`/orders/${order.id}`}>
                <Package className="size-4" />
                View Order Details
              </Link>
            </Button>
          )}
          <Button asChild variant="outline">
            <Link href="/#shop">Continue Shopping</Link>
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
