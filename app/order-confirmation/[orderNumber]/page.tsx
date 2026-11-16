"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { CheckCircle, Package } from "lucide-react";
import { getOrder } from "@/lib/api/orders.functions";
import { clearCart } from "@/lib/cart";

export default function OrderConfirmationPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = params.orderNumber;
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    clearCart();
    getOrder({ data: { orderNumber } })
      .then(setOrder)
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [orderNumber]);

  if (loading) return null;

  if (!order) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-background px-4">
        <div className="max-w-md text-center">
          <Package className="mx-auto size-12 text-muted-foreground/40" />
          <h1 className="mt-4 font-serif text-2xl font-semibold">Order not found</h1>
          <p className="mt-2 text-sm text-muted-foreground">We couldn't find this order. Please check your order number.</p>
          <Link href="/" className="mt-6 inline-block bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand">
            Go home
          </Link>
        </div>
      </div>
    );
  }

  const items = typeof order.items === "string" ? JSON.parse(order.items) : order.items;

  return (
    <div className="bg-background py-16 text-foreground">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <CheckCircle className="mx-auto size-16 text-green-600" />
        <h1 className="mt-4 font-serif text-3xl font-semibold">Order confirmed!</h1>
        <p className="mt-2 text-muted-foreground">
          Thank you for your order. Your order number is <strong className="text-foreground">{order.orderNumber}</strong>
        </p>
        <p className="text-sm text-muted-foreground">
          A confirmation has been sent to <strong>{order.customerEmail}</strong>
        </p>

        <div className="mt-10 border border-border bg-cream p-6 text-left">
          <h2 className="mb-4 font-serif text-xl font-semibold">Order details</h2>
          <div className="space-y-3 text-sm">
            {items.map((item: any, i: number) => (
              <div key={i} className="flex items-center gap-3 border-b border-border pb-3">
                <img src={item.image} alt={item.name} className="size-14 object-cover bg-background" />
                <div className="flex-1">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold">${((item.variantPrice ?? item.price) * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Subtotal</span>
              <span>${order.subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span>{order.shippingCost === 0 ? "Free" : `$${order.shippingCost.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-semibold text-lg border-t border-border pt-2">
              <span>Total</span>
              <span>${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 border border-border p-6 text-left">
          <h3 className="font-serif text-lg font-semibold">Shipping to</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {order.customerName}<br />
            {order.shippingAddress}<br />
            {order.shippingCity}, {order.shippingPostcode}<br />
            {order.shippingCountry}
          </p>
        </div>

        <Link href="/" className="mt-8 inline-block bg-foreground px-8 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
