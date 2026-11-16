import type { Metadata } from "next";
import { CategoryPage } from "@/components/CategoryPage";
import type { Product } from "@/components/CategoryPage";
import { getProductsByCategory } from "@/lib/api/products.functions";
import type { ProductDetail } from "@/lib/products";

const CATEGORY = "Engineered Wood";
const catEngineered = "/images/cat-engineered.jpg";
const floorBg = "/images/floor-bg.jpg";

export const metadata: Metadata = {
  title: "Engineered Wood Flooring | Northernest, Vidar & More",
  description:
    "Shop engineered hardwood flooring in white oak, European oak, hickory and maple. Wide planks, wire-brushed finishes, click-lock and glue-down systems.",
};

export const dynamic = "force-dynamic";

export default async function Page() {
  let databaseProducts: ProductDetail[] = [];
  try {
    const rows = await getProductsByCategory({ data: { category: CATEGORY } });
    databaseProducts = (rows ?? []) as unknown as ProductDetail[];
  } catch (error) {
    console.error("Failed to load engineered wood products from database", error);
  }

  const latestIdByCollection = new Map<string, number>();
  for (const product of databaseProducts) {
    const id = (product as ProductDetail & { id?: number }).id ?? 0;
    latestIdByCollection.set(
      product.collection,
      Math.max(latestIdByCollection.get(product.collection) ?? 0, id),
    );
  }
  const collectionRank = new Map<string, number>();
  [...latestIdByCollection.entries()]
    .sort((a, b) => b[1] - a[1])
    .forEach(([collection], index) => collectionRank.set(collection, index));

  const ordered = [...databaseProducts].sort((a, b) => {
    const rankSort =
      (collectionRank.get(a.collection) ?? Number.MAX_SAFE_INTEGER) -
      (collectionRank.get(b.collection) ?? Number.MAX_SAFE_INTEGER);
    if (rankSort !== 0) return rankSort;
    return (
      ((a as ProductDetail & { id?: number }).id ?? 0) -
      ((b as ProductDetail & { id?: number }).id ?? 0)
    );
  });

  const products: Product[] = ordered
    .filter((product) => product?.slug)
    .map((product) => ({
      slug: product.slug,
      name: product.name,
      collection: product.collection,
      price: product.price,
      was: product.was,
      img: product.images?.[0] || catEngineered,
      badge: product.badge,
      keywords: [
        ...(product.specs ?? []).map((spec) => `${spec.label} ${spec.value}`),
        ...(product.features ?? []),
      ].join(" "),
    }));

  return (
    <CategoryPage
      eyebrow="Engineered"
      title="Engineered Wood Flooring"
      intro="Real oak veneer over a multi-layer core — the natural beauty of solid wood, with the stability to handle modern homes and underfloor heating."
      hero={floorBg}
      filters={[]}
      productsFullWidth
      hideEyebrow
      bannerCompact
      promoBanner
      heroCtaText="Enquire Now"
      tags={[
        "Northernest",
        "Vermont",
        "Elite",
        "Grand Chateau",
        "White Oak",
        "European Oak",
        "Hickory",
        "Maple",
        "Oak Click System",
        "Wire Brushed",
        "Smooth",
        "Grey",
        "ABC",
        "ABCD",
        "Character (ABCD)",
        "2mm",
        "3mm",
        "3/4\"",
        "7 1/2\"",
        "Nail Down",
        "Glue Down",
        "Click Lock",
        "Canadian Made",
      ]}
      showAllProducts
      pageSize={48}
      products={products}
      faq={[
        {
          q: "Can engineered wood be used with underfloor heating?",
          a: "Yes — most of our engineered floors are UFH-compatible. Look for the UFH badge on the product page.",
        },
        {
          q: "How thick is the real-wood top layer?",
          a: "Our wear layers range from 2mm to 6mm. Thicker layers can be sanded back and refinished multiple times.",
        },
        {
          q: "What's the difference between oiled and lacquered?",
          a: "Oiled finishes soak into the grain for a natural matte look; lacquered finishes sit on top for a harder, more uniform surface.",
        },
      ]}
    />
  );
}
