"use server";

import { z } from "zod";
import { eq, like, or } from "drizzle-orm";
import { db, schema } from "@/lib/db";

const productSchema = z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  collection: z.string().min(1),
  category: z.string().min(1),
  price: z.number().min(0),
  was: z.number().min(0).optional(),
  images: z.array(z.string()).default([]),
  badge: z.string().optional(),
  rating: z.number().min(0).max(5).default(4.5),
  reviewCount: z.number().int().min(0).default(0),
  description: z.string().default(""),
  longDescription: z.string().default(""),
  features: z.array(z.string()).default([]),
  specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  variants: z.array(z.object({ label: z.string(), price: z.number() })).default([]),
  relatedSlugs: z.array(z.string()).default([]),
});

export type ProductFormData = z.infer<typeof productSchema>;

export async function listProducts() {
  const rows = await db
    .select()
    .from(schema.products)
    .orderBy(schema.products.createdAt)
    .all();
  return rows.map(deserialize);
}

export async function getProduct(args: { data: { slug: string } }) {
  const { slug } = z.object({ slug: z.string() }).parse(args.data);
  const row = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.slug, slug))
    .get();
  if (!row) throw new Error("Product not found");
  return deserialize(row);
}

export async function createProduct(args: { data: z.infer<typeof productSchema> }) {
  const data = productSchema.parse(args.data);
  await db
    .insert(schema.products)
    .values({
      slug: data.slug,
      name: data.name,
      collection: data.collection,
      category: data.category,
      price: data.price,
      was: data.was ?? null,
      images: JSON.stringify(data.images),
      badge: data.badge ?? null,
      rating: data.rating,
      reviewCount: data.reviewCount,
      description: data.description,
      longDescription: data.longDescription,
      features: JSON.stringify(data.features),
      specs: JSON.stringify(data.specs),
      variants: JSON.stringify(data.variants),
      relatedSlugs: JSON.stringify(data.relatedSlugs),
    })
    .run();
  return { success: true, slug: data.slug };
}

export async function updateProduct(args: {
  data: z.infer<typeof productSchema> & { originalSlug: string };
}) {
  const { originalSlug, ...rest } = productSchema
    .extend({ originalSlug: z.string() })
    .parse(args.data);
  await db
    .update(schema.products)
    .set({
      slug: rest.slug,
      name: rest.name,
      collection: rest.collection,
      category: rest.category,
      price: rest.price,
      was: rest.was ?? null,
      images: JSON.stringify(rest.images),
      badge: rest.badge ?? null,
      rating: rest.rating,
      reviewCount: rest.reviewCount,
      description: rest.description,
      longDescription: rest.longDescription,
      features: JSON.stringify(rest.features),
      specs: JSON.stringify(rest.specs),
      variants: JSON.stringify(rest.variants),
      relatedSlugs: JSON.stringify(rest.relatedSlugs),
    })
    .where(eq(schema.products.slug, originalSlug))
    .run();
  return { success: true, slug: rest.slug };
}

export async function deleteProduct(args: { data: { slug: string } }) {
  const { slug } = z.object({ slug: z.string() }).parse(args.data);
  await db.delete(schema.products).where(eq(schema.products.slug, slug)).run();
  return { success: true };
}

export async function searchProducts(args: { data: { q: string } }) {
  const { q } = z.object({ q: z.string().min(1) }).parse(args.data);
  const term = `%${q}%`;
  const rows = await db
    .select()
    .from(schema.products)
    .where(or(like(schema.products.name, term), like(schema.products.collection, term)))
    .limit(10)
    .all();
  return rows.map(deserialize);
}

export async function getProductsByCategory(args: { data: { category: string } }) {
  const { category } = z.object({ category: z.string() }).parse(args.data);
  const rows = await db
    .select()
    .from(schema.products)
    .where(eq(schema.products.category, category))
    .all();
  return rows.map(deserialize);
}

function deserialize(row: any) {
  return {
    ...row,
    was: row.was ?? undefined,
    badge: row.badge ?? undefined,
    images: JSON.parse(row.images || "[]"),
    features: JSON.parse(row.features || "[]"),
    specs: JSON.parse(row.specs || "[]"),
    variants: JSON.parse(row.variants || "[]"),
    relatedSlugs: JSON.parse(row.relatedSlugs || "[]"),
  };
}
