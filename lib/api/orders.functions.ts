"use server";

import { z } from "zod";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";

function generateOrderNumber(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = (date.getMonth() + 1).toString().padStart(2, "0");
  const d = date.getDate().toString().padStart(2, "0");
  const rand = Math.floor(Math.random() * 99999)
    .toString()
    .padStart(5, "0");
  return `HF-${y}${m}${d}-${rand}`;
}

const createOrderSchema = z.object({
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().optional(),
  shippingAddress: z.string().min(1),
  shippingCity: z.string().min(1),
  shippingPostcode: z.string().min(1),
  shippingCountry: z.string().default("United Kingdom"),
  items: z.string(),
  subtotal: z.number(),
  shippingCost: z.number(),
  total: z.number(),
  paymentIntentId: z.string().optional(),
});

export async function createOrder(args: { data: z.input<typeof createOrderSchema> }) {
  const data = createOrderSchema.parse(args.data);
  const orderNumber = generateOrderNumber();
  const result = await db
    .insert(orders)
    .values({
      orderNumber,
      customerName: data.customerName,
      customerEmail: data.customerEmail,
      customerPhone: data.customerPhone ?? null,
      shippingAddress: data.shippingAddress,
      shippingCity: data.shippingCity,
      shippingPostcode: data.shippingPostcode,
      shippingCountry: data.shippingCountry ?? "United Kingdom",
      items: data.items,
      subtotal: data.subtotal,
      shippingCost: data.shippingCost,
      total: data.total,
      paymentIntentId: data.paymentIntentId ?? null,
      status: "pending",
      paymentStatus: data.paymentIntentId ? "paid" : "unpaid",
    })
    .returning();
  return result[0];
}

const orderNumberSchema = z.object({ orderNumber: z.string() });

export async function getOrder(args: { data: z.infer<typeof orderNumberSchema> }) {
  const data = orderNumberSchema.parse(args.data);
  const result = await db
    .select()
    .from(orders)
    .where(eq(orders.orderNumber, data.orderNumber))
    .limit(1)
    .all();
  return result[0] ?? null;
}

const listSchema = z
  .object({
    status: z.string().optional(),
    search: z.string().optional(),
    limit: z.number().optional(),
    offset: z.number().optional(),
  })
  .optional();

export async function listOrders(args?: { data?: z.infer<typeof listSchema> }) {
  const data = listSchema.parse(args?.data);
  const results = await db.select().from(orders).orderBy(desc(orders.createdAt)).all();
  let filtered = results;
  if (data?.status) {
    filtered = filtered.filter((o) => o.status === data.status);
  }
  if (data?.search) {
    const s = data.search.toLowerCase();
    filtered = filtered.filter(
      (o) =>
        o.orderNumber.toLowerCase().includes(s) ||
        o.customerName.toLowerCase().includes(s) ||
        o.customerEmail.toLowerCase().includes(s),
    );
  }
  const limit = data?.limit ?? 50;
  const offset = data?.offset ?? 0;
  return {
    orders: filtered.slice(offset, offset + limit),
    total: filtered.length,
  };
}

const updateOrderSchema = z.object({
  orderNumber: z.string(),
  status: z.string(),
  paymentStatus: z.string().optional(),
  notes: z.string().optional(),
});

export async function updateOrderStatus(args: {
  data: z.infer<typeof updateOrderSchema>;
}) {
  const data = updateOrderSchema.parse(args.data);
  const updateData: Record<string, string> = {
    status: data.status,
    updatedAt: new Date().toISOString(),
  };
  if (data.paymentStatus) updateData.paymentStatus = data.paymentStatus;
  if (data.notes !== undefined) updateData.notes = data.notes;
  await db
    .update(orders)
    .set(updateData as any)
    .where(eq(orders.orderNumber, data.orderNumber))
    .run();
  return { success: true };
}

const emailSchema = z.object({ email: z.string().email() });

export async function getOrdersByEmail(args: { data: z.infer<typeof emailSchema> }) {
  const data = emailSchema.parse(args.data);
  return await db
    .select()
    .from(orders)
    .where(eq(orders.customerEmail, data.email))
    .orderBy(desc(orders.createdAt))
    .all();
}
