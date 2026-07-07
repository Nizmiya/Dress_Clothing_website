"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CreditCard, Truck } from "lucide-react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/context/auth-context";
import { useCart } from "@/context/cart-context";
import {
  calculateShipping,
  calculateTax,
  useOrders,
} from "@/context/order-context";
import type { PaymentInfo } from "@/lib/types";

export default function CheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, clearCart } = useCart();
  const { createOrder } = useOrders();

  const [paymentMethod, setPaymentMethod] = useState<PaymentInfo["method"]>("card");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    country: "United States",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    upiId: "",
  });

  useEffect(() => {
    if (items.length === 0) {
      router.replace("/cart");
    }
  }, [items.length, router]);

  useEffect(() => {
    if (user) {
      setForm((f) => ({
        ...f,
        fullName: user.name,
        email: user.email,
      }));
    }
  }, [user]);

  const shippingCost = calculateShipping(subtotal);
  const tax = calculateTax(subtotal);
  const total = subtotal + shippingCost + tax;

  function updateField(field: string, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!user) {
      router.push("/login?redirect=/checkout");
      return;
    }

    if (paymentMethod === "card") {
      if (form.cardNumber.replace(/\s/g, "").length < 16) {
        setError("Please enter a valid card number");
        return;
      }
    }

    setProcessing(true);

    await new Promise((r) => setTimeout(r, 1500));

    const payment: PaymentInfo =
      paymentMethod === "card"
        ? { method: "card", cardLast4: form.cardNumber.slice(-4) }
        : paymentMethod === "upi"
          ? { method: "upi" }
          : { method: "cod" };

    const order = createOrder({
      userId: user.id,
      userEmail: user.email,
      items: items.map((i) => ({
        productId: i.productId,
        name: i.name,
        price: i.price,
        image: i.image,
        color: i.color,
        size: i.size,
        quantity: i.quantity,
      })),
      shipping: {
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        address: form.address,
        city: form.city,
        state: form.state,
        zipCode: form.zipCode,
        country: form.country,
      },
      payment,
      subtotal,
      shippingCost,
      tax,
      total,
    });

    clearCart();
    setProcessing(false);
    router.push(`/order-confirmation/${order.id}`);
  }

  if (items.length === 0) return null;

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-light tracking-wide mb-8">Checkout</h1>

        {!user && (
          <div className="mb-6 p-4 rounded-lg bg-secondary text-sm">
            Please{" "}
            <Link href="/login?redirect=/checkout" className="text-primary font-medium underline">
              sign in
            </Link>{" "}
            or{" "}
            <Link href="/register?redirect=/checkout" className="text-primary font-medium underline">
              create an account
            </Link>{" "}
            to complete your order.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {error && (
                <p className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">
                  {error}
                </p>
              )}

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Truck className="size-5" />
                    Shipping Address
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      value={form.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      type="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Phone</label>
                    <Input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      required
                    />
                  </div>
                  <div className="sm:col-span-2 space-y-2">
                    <label className="text-sm font-medium">Address</label>
                    <Input
                      value={form.address}
                      onChange={(e) => updateField("address", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">City</label>
                    <Input
                      value={form.city}
                      onChange={(e) => updateField("city", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">State</label>
                    <Input
                      value={form.state}
                      onChange={(e) => updateField("state", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">ZIP Code</label>
                    <Input
                      value={form.zipCode}
                      onChange={(e) => updateField("zipCode", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Country</label>
                    <Input
                      value={form.country}
                      onChange={(e) => updateField("country", e.target.value)}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <CreditCard className="size-5" />
                    Payment Method
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {(["card", "upi", "cod"] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors ${
                          paymentMethod === method
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border hover:bg-muted"
                        }`}
                      >
                        {method === "card"
                          ? "Credit/Debit Card"
                          : method === "upi"
                            ? "UPI"
                            : "Cash on Delivery"}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === "card" && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2 space-y-2">
                        <label className="text-sm font-medium">Card Number</label>
                        <Input
                          placeholder="4242 4242 4242 4242"
                          value={form.cardNumber}
                          onChange={(e) => updateField("cardNumber", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Expiry</label>
                        <Input
                          placeholder="MM/YY"
                          value={form.cardExpiry}
                          onChange={(e) => updateField("cardExpiry", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">CVV</label>
                        <Input
                          placeholder="123"
                          value={form.cardCvv}
                          onChange={(e) => updateField("cardCvv", e.target.value)}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {paymentMethod === "upi" && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">UPI ID</label>
                      <Input
                        placeholder="yourname@upi"
                        value={form.upiId}
                        onChange={(e) => updateField("upiId", e.target.value)}
                        required
                      />
                    </div>
                  )}

                  {paymentMethod === "cod" && (
                    <p className="text-sm text-muted-foreground">
                      Pay with cash when your order is delivered.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            <div>
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle className="text-lg">Your Order</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {items.map((item) => (
                      <div
                        key={`${item.productId}-${item.size}-${item.color}`}
                        className="flex gap-3"
                      >
                        <div className="relative size-14 shrink-0 rounded-md overflow-hidden bg-muted">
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
                            {item.size} · Qty {item.quantity}
                          </p>
                          <p className="text-sm font-medium">
                            ${(item.price * item.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-border pt-3 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>
                        {shippingCost === 0 ? "Free" : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-semibold text-base pt-2 border-t">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="gold"
                    className="w-full"
                    size="lg"
                    disabled={processing || !user}
                  >
                    {processing ? "Processing..." : `Pay $${total.toFixed(2)}`}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </form>
      </main>
      <Footer />
    </>
  );
}
