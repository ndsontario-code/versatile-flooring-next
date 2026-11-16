"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useCart } from "@/components/CartProvider";
import { createPaymentIntent } from "@/lib/api/payment.functions";
import { createOrder } from "@/lib/api/orders.functions";
import { ArrowLeft, ShoppingBag } from "lucide-react";

const stripePromise = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY
  ? loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY)
  : null;

function CheckoutPage() {
  const { items, total, count } = useCart();
  const [step, setStep] = useState<"review" | "shipping" | "payment">("review");
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    shippingAddress: "",
    shippingCity: "",
    shippingPostcode: "",
  });
  const [submitting, setSubmitting] = useState(false);

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-background px-4">
        <ShoppingBag className="size-12 text-muted-foreground/40" />
        <p className="text-lg font-semibold">Your basket is empty</p>
        <Link href="/" className="bg-foreground px-6 py-2 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand">
          Continue shopping
        </Link>
      </div>
    );
  }

  const shippingCost = total >= 199 ? 0 : 9.99;
  const grandTotal = total + shippingCost;

  return (
    <div className="bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <Link href="/" className="mb-6 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ArrowLeft className="size-4" />
          Back
        </Link>

        <h1 className="font-serif text-4xl font-semibold">Checkout</h1>

        {/* Steps */}
        <div className="mt-6 mb-10 flex items-center gap-2 text-sm">
          {["review", "shipping", "payment"].map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span
                className={`flex size-7 items-center justify-center rounded-full text-xs font-bold ${
                  step === s
                    ? "bg-foreground text-background"
                    : ["review", "shipping"].indexOf(step) > i
                      ? "bg-brand text-white"
                      : "border border-border text-muted-foreground"
                }`}
              >
                {i + 1}
              </span>
              <span className={step === s ? "font-semibold" : "text-muted-foreground"}>
                {s === "review" ? "Review" : s === "shipping" ? "Shipping" : "Payment"}
              </span>
              {i < 2 && <span className="text-muted-foreground/30">—</span>}
            </span>
          ))}
        </div>

        {step === "review" && (
          <ReviewStep
            items={items}
            total={total}
            shippingCost={shippingCost}
            grandTotal={grandTotal}
            onContinue={() => setStep("shipping")}
          />
        )}

        {step === "shipping" && (
          <ShippingStep
            formData={formData}
            onChange={setFormData}
            onBack={() => setStep("review")}
            onContinue={() => setStep("payment")}
          />
        )}

        {step === "payment" && (
          <PaymentStep
            formData={formData}
            total={grandTotal}
            items={items}
            shippingCost={shippingCost}
            onBack={() => setStep("shipping")}
          />
        )}
      </div>
    </div>
  );
}

function ReviewStep({
  items, total, shippingCost, grandTotal, onContinue,
}: {
  items: any[];
  total: number;
  shippingCost: number;
  grandTotal: number;
  onContinue: () => void;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      <div>
        <h2 className="mb-4 font-serif text-2xl font-semibold">Basket summary</h2>
        <ul className="space-y-4">
          {items.map((item) => (
            <li key={`${item.slug}-${item.variantLabel ?? ""}`} className="flex gap-4 border-b border-border pb-4">
              <img src={item.image} alt={item.name} className="size-20 object-cover bg-cream" />
              <div className="flex-1">
                <p className="font-semibold">{item.name}</p>
                {item.variantLabel && <p className="text-sm text-muted-foreground">{item.variantLabel}</p>}
                <p className="mt-1 text-sm">
                  {item.quantity} × ${(item.variantPrice ?? item.price).toFixed(2)}
                </p>
              </div>
              <p className="font-semibold">${((item.variantPrice ?? item.price) * item.quantity).toFixed(2)}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="border border-border bg-cream p-6 h-fit">
        <h3 className="mb-4 font-serif text-xl font-semibold">Order total</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Delivery</span>
            <span>{shippingCost === 0 ? <span className="text-brand">Free</span> : `$${shippingCost.toFixed(2)}`}</span>
          </div>
          <div className="border-t border-border pt-2 flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${grandTotal.toFixed(2)}</span>
          </div>
        </div>
        <button
          onClick={onContinue}
          className="mt-6 w-full bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand"
        >
          Continue to shipping
        </button>
      </div>
    </div>
  );
}

function ShippingStep({
  formData, onChange, onBack, onContinue,
}: {
  formData: any;
  onChange: (d: any) => void;
  onBack: () => void;
  onContinue: () => void;
}) {
  const set = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    onChange({ ...formData, [field]: e.target.value });
  const valid =
    formData.customerName &&
    formData.customerEmail &&
    formData.shippingAddress &&
    formData.shippingCity &&
    formData.shippingPostcode;

  return (
    <div className="max-w-lg">
      <h2 className="mb-6 font-serif text-2xl font-semibold">Shipping details</h2>
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Full name *</label>
          <input value={formData.customerName} onChange={set("customerName")} className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="John Doe" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email *</label>
            <input value={formData.customerEmail} onChange={set("customerEmail")} type="email" className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="john@example.com" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Phone</label>
            <input value={formData.customerPhone} onChange={set("customerPhone")} className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="+44..." />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Address *</label>
          <input value={formData.shippingAddress} onChange={set("shippingAddress")} className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="123 High Street" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1 block text-sm font-medium">City *</label>
            <input value={formData.shippingCity} onChange={set("shippingCity")} className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="London" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Postcode *</label>
            <input value={formData.shippingPostcode} onChange={set("shippingPostcode")} className="w-full border border-border bg-background px-4 py-2.5 text-sm focus:border-foreground focus:outline-none" placeholder="EC1A 1BB" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex gap-4">
        <button onClick={onBack} className="border border-border px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-cream">
          Back
        </button>
        <button
          onClick={onContinue}
          disabled={!valid}
          className="flex-1 bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand disabled:opacity-40"
        >
          Continue to payment
        </button>
      </div>
    </div>
  );
}

function PaymentStep({
  formData, total, items, shippingCost, onBack,
}: {
  formData: any;
  total: number;
  items: any[];
  shippingCost: number;
  onBack: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const router = useRouter();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setProcessing(true);
    setError("");

    const { error: submitError } = await elements.submit();
    if (submitError) {
      setError(submitError.message ?? "Validation error");
      setProcessing(false);
      return;
    }

    const { error: paymentError, paymentIntent } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (paymentError) {
      setError(paymentError.message ?? "Payment failed");
      setProcessing(false);
      return;
    }

    if (paymentIntent?.status === "succeeded" || paymentIntent?.status === "processing") {
      try {
        const order = await createOrder({
          data: {
            customerName: formData.customerName,
            customerEmail: formData.customerEmail,
            customerPhone: formData.customerPhone,
            shippingAddress: formData.shippingAddress,
            shippingCity: formData.shippingCity,
            shippingPostcode: formData.shippingPostcode,
            items: JSON.stringify(items),
            subtotal: total - shippingCost,
            shippingCost,
            total,
            paymentIntentId: paymentIntent.id,
          },
        });
        router.push(`/order-confirmation/${order.orderNumber}`);
      } catch {
        setError("Order could not be saved. Please contact support.");
        setProcessing(false);
      }
    }
  };

  if (!stripePromise) {
    return (
      <div className="max-w-lg">
        <h2 className="mb-4 font-serif text-2xl font-semibold">Payment</h2>
        <p className="mb-6 text-muted-foreground">Payment is not configured. In test mode, proceed without payment.</p>
        <button
          onClick={async () => {
            setProcessing(true);
            try {
              const order = await createOrder({
                data: {
                  customerName: formData.customerName,
                  customerEmail: formData.customerEmail,
                  customerPhone: formData.customerPhone,
                  shippingAddress: formData.shippingAddress,
                  shippingCity: formData.shippingCity,
                  shippingPostcode: formData.shippingPostcode,
                  items: JSON.stringify(items),
                  subtotal: total - shippingCost,
                  shippingCost,
                  total,
                },
              });
              router.push(`/order-confirmation/${order.orderNumber}`);
            } catch {
              setError("Order could not be saved.");
              setProcessing(false);
            }
          }}
          disabled={processing}
          className="w-full bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand disabled:opacity-40"
        >
          {processing ? "Processing..." : "Place order (test)"}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg">
      <h2 className="mb-4 font-serif text-2xl font-semibold">Payment</h2>
      <p className="mb-6 text-sm text-muted-foreground">
        Total: <strong>${total.toFixed(2)}</strong>
      </p>
      <PaymentElement />
      {error && <p className="mt-3 text-sm text-red-500">{error}</p>}
      <div className="mt-8 flex gap-4">
        <button type="button" onClick={onBack} disabled={processing} className="border border-border px-6 py-3 text-sm font-semibold uppercase tracking-wider hover:bg-cream disabled:opacity-40">
          Back
        </button>
        <button
          type="submit"
          disabled={!stripe || processing}
          className="flex-1 bg-foreground px-6 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand disabled:opacity-40"
        >
          {processing ? "Processing..." : `Pay $${total.toFixed(2)}`}
        </button>
      </div>
    </form>
  );
}

function CheckoutPageWrapper() {
  return (
    <StripeWrap>
      <CheckoutPage />
    </StripeWrap>
  );
}

function StripeWrap({ children }: { children: React.ReactNode }) {
  if (!stripePromise) return <>{children}</>;
  return (
    <Elements stripe={stripePromise} options={{ mode: "payment", currency: "gbp", amount: 0 }}>
      {children}
    </Elements>
  );
}

export default CheckoutPageWrapper;
