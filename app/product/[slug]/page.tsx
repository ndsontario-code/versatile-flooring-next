import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { getProduct } from "@/lib/api/products.functions";
import { checkAuth } from "@/lib/api/auth.functions";
import ProductClientPage from "./ProductClientPage";

type Props = { params: Promise<{ slug: string }> };

async function resolveProduct(slug: string) {
  try {
    return await getProduct({ data: { slug } });
  } catch {
    return (getProductBySlug(slug) as any) ?? null;
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  return {
    title: product ? `${product.name} — Heritage Floors` : "Product — Heritage Floors",
    description: product?.description ?? "",
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product) notFound();

  const { authenticated } = await checkAuth();

  return <ProductClientPage product={product} slug={slug} isAdmin={authenticated} />;
}
