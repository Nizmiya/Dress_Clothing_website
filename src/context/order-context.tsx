"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { Order, OrderItem, PaymentInfo, ShippingAddress } from "@/lib/types";
import { ORDERS_KEY, getItem, setItem } from "@/lib/storage";

type CreateOrderInput = {
  userId: string;
  userEmail: string;
  items: OrderItem[];
  shipping: ShippingAddress;
  payment: PaymentInfo;
  subtotal: number;
  shippingCost: number;
  tax: number;
  total: number;
};

type OrderContextType = {
  orders: Order[];
  createOrder: (input: CreateOrderInput) => Order;
  getOrderById: (id: string) => Order | undefined;
  getOrdersByUser: (userId: string) => Order[];
  trackOrder: (orderId: string, email: string) => Order | undefined;
};

const OrderContext = createContext<OrderContextType | null>(null);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setOrders(getItem<Order[]>(ORDERS_KEY, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      setItem(ORDERS_KEY, orders);
    }
  }, [orders, hydrated]);

  const createOrder = useCallback((input: CreateOrderInput): Order => {
    const now = new Date().toISOString();
    const order: Order = {
      id: `NZ-${Date.now().toString(36).toUpperCase()}`,
      ...input,
      status: input.payment.method === "cod" ? "confirmed" : "confirmed",
      createdAt: now,
      updatedAt: now,
    };
    setOrders((prev) => [order, ...prev]);
    return order;
  }, []);

  const getOrderById = useCallback(
    (id: string) => orders.find((o) => o.id === id),
    [orders]
  );

  const getOrdersByUser = useCallback(
    (userId: string) =>
      orders
        .filter((o) => o.userId === userId)
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        ),
    [orders]
  );

  const trackOrder = useCallback(
    (orderId: string, email: string) =>
      orders.find(
        (o) =>
          o.id.toLowerCase() === orderId.toLowerCase() &&
          o.userEmail.toLowerCase() === email.toLowerCase()
      ),
    [orders]
  );

  return (
    <OrderContext.Provider
      value={{ orders, createOrder, getOrderById, getOrdersByUser, trackOrder }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrders must be used within OrderProvider");
  return ctx;
}

export function calculateShipping(subtotal: number): number {
  return subtotal >= 75 ? 0 : 9.99;
}

export function calculateTax(subtotal: number): number {
  return Math.round(subtotal * 0.08 * 100) / 100;
}
