"use server";

import { z } from "zod";

const paymentSchema = z.object({
  amount: z.number().positive(),
  currency: z.string().default("gbp"),
});

export async function createPaymentIntent(args: {
  data: z.infer<typeof paymentSchema>;
}) {
  const data = paymentSchema.parse(args.data);
  const stripeSecret = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecret) {
    return { clientSecret: null, error: "Stripe not configured" };
  }
  try {
    const stripe = await import("stripe");
    const client = new stripe.default(stripeSecret, {
      apiVersion: "2025-03-31.basil" as any,
    });
    const paymentIntent = await client.paymentIntents.create({
      amount: Math.round(data.amount * 100),
      currency: data.currency,
      automatic_payment_methods: { enabled: true },
    });
    return { clientSecret: paymentIntent.client_secret, error: null };
  } catch (err: any) {
    return { clientSecret: null, error: err.message };
  }
}
