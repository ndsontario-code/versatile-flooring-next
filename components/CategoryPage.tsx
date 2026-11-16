"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { getProductsByCategory } from "@/lib/api/products.functions";
const SHOWCASE_COLLECTIONS = new Set([
  "Egger Pro",
  "1867 Floors",
  "Handmade",
  "Metro",
  "Lagom",
  "Evolve",
  "Type",
  "Sunset",
  "Woden 6mm",
  "Woden 9mm",
  "Woden 7mm Diamond",
  "Woden 10mm",
  "Woden 11mm",
  "Vermont",
  "Elite",
  "Grand Chateau",
]);
const lifestyle1 = "/images/lifestyle-1.jpg";
const lifestyle2 = "/images/lifestyle-2.jpg";
const lifestyle3 = "/images/lifestyle-3.jpg";

export type Product = {
  slug: string;
  name: string;
  collection: string;
  price: number;
  was?: number;
  img: string;
  badge?: string;
  keywords?: string;
};

export type CategoryPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  hero: string;
  filters: { label: string; options: string[] }[];
  tags?: string[];
  products: Product[];
  faq: { q: string; a: string }[];
  /** If set, fetches additional products from DB by category name and merges with the static `products` array */
  category?: string;
  /** If true, uses a wider container layout */
  wide?: boolean;
  /** If true, the product grid section spans full viewport width */
  productsFullWidth?: boolean;
  /** If true, uses a shorter banner/hero */
  bannerCompact?: boolean;
  /** If true, hides the breadcrumb bar */
  hideBreadcrumb?: boolean;
  /** If true, hides the eyebrow text in the hero */
  hideEyebrow?: boolean;
  /** Custom text for the hero CTA button (default: "Order Free Samples") */
  heroCtaText?: string;
  /** If true, shows the Summer Sale promo banner */
  promoBanner?: boolean;
  /** If true, shows every collection instead of only the showcase collections */
  showAllProducts?: boolean;
  /** Number of products shown before the View more button (default: 12) */
  pageSize?: number;
};

function productToCard(p: any): Product {
  return {
    slug: p.slug,
    name: p.name,
    collection: p.collection,
    price: p.price,
    was: p.was ?? undefined,
    img: (p.images ?? [])[0] || "",
    badge: p.badge ?? undefined,
    keywords: (p.specs ?? [])
      .map((spec: { label: string; value: string }) => `${spec.label} ${spec.value}`)
      .join(" "),
  };
}

export function CategoryPage(props: CategoryPageProps) {
  const { eyebrow, title, intro, hero, filters, tags, products: staticProducts, faq, category, wide, productsFullWidth, bannerCompact, hideBreadcrumb, hideEyebrow, heroCtaText, promoBanner, showAllProducts, pageSize } = props;
  const containerClass = wide ? "mx-auto max-w-[1600px] px-4" : "mx-auto max-w-7xl px-4";
  const [dbProducts, setDbProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (!category) return;
    getProductsByCategory({ data: { category } })
      .then((rows) => {
        if (Array.isArray(rows)) setDbProducts(rows.map(productToCard));
      })
      .catch(() => {});
  }, [category]);

  const staticSlugs = new Set(staticProducts.map((p) => p.slug));
  const merged = [...staticProducts, ...dbProducts.filter((p) => !staticSlugs.has(p.slug))];
  const products = showAllProducts
    ? merged
    : merged.filter((p) => SHOWCASE_COLLECTIONS.has(p.collection));

  const [selectedFilters, setSelectedFilters] = useState<Record<string, string[]>>({});
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("Most popular");
  const PAGE_SIZE = pageSize ?? 12;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const productRating = useMemo(() => {
    const ratings: Record<string, { stars: number; count: number }> = {};
    const seen = new Set<string>();
    const hash = (s: string) => { let h = 0; for (let i = 0; i < s.length; i++) { h = ((h << 5) - h) + s.charCodeAt(i); h |= 0; } return Math.abs(h); };
    for (const p of products) {
      if (seen.has(p.slug)) continue; seen.add(p.slug);
      const h = hash(p.slug);
      ratings[p.slug] = {
        stars: 3.5 + (h % 15) / 10,
        count: 39 + (h % 52),
      };
    }
    return ratings;
  }, [products]);

  const [productMeters, setProductMeters] = useState<Record<string, number>>({});
  const slugsKey = products.map(p => p.slug).join(',');
  useEffect(() => {
    const meters: Record<string, number> = {};
    const seen = new Set<string>();
    for (const p of products) {
      if (seen.has(p.slug)) continue; seen.add(p.slug);
      meters[p.slug] = 150 + Math.floor(Math.random() * 500);
    }
    setProductMeters(meters);
  }, [slugsKey]);

  const toggleFilter = (label: string, option: string) => {
    setSelectedFilters(prev => {
      const current = prev[label] ?? [];
      const next = current.includes(option)
        ? current.filter(o => o !== option)
        : [...current, option];
      const updated = { ...prev };
      if (next.length) updated[label] = next;
      else delete updated[label];
      return updated;
    });
    setVisibleCount(PAGE_SIZE);
  };

  const matchesFilter = (product: Product, label: string, option: string): boolean => {
    if (label === "Price") {
      const num = option.match(/\$?(\d+)/g)?.map(Number) ?? [];
      if (option.startsWith("Under")) return product.price < (num[0] ?? Infinity);
      if (option.includes("–")) return product.price >= (num[0] ?? 0) && product.price <= (num[1] ?? Infinity);
      if (option.startsWith("Over") || option.startsWith("Above")) return product.price >= (num[0] ?? 0);
      return true;
    }
    const text = option.toLowerCase();
    return (
      product.name.toLowerCase().includes(text) ||
      product.collection.toLowerCase().includes(text) ||
      (product.keywords ?? "").toLowerCase().includes(text)
    );
  };

  const filtered = selectedFilters && Object.keys(selectedFilters).length > 0
    ? products.filter(p =>
        Object.entries(selectedFilters).every(([label, options]) =>
          options.some(opt => matchesFilter(p, label, opt))
        )
      )
    : products;

  const tagged = activeTag
    ? filtered.filter((p) => {
        const text = `${p.name} ${p.collection} ${p.keywords ?? ""}`.toLowerCase();
        return text.includes(activeTag.toLowerCase());
      })
    : filtered;

  const sorted = [...tagged];
  if (sortBy === "Price: low to high") sorted.sort((a, b) => a.price - b.price);
  if (sortBy === "Price: high to low") sorted.sort((a, b) => b.price - a.price);

  const visibleProducts = sorted.slice(0, visibleCount);
  const hasMore = visibleCount < sorted.length;
  const totalCount = sorted.length;

  return (
    <div className="bg-white text-foreground">
      {!hideBreadcrumb && (
        <div className="border-b border-border bg-cream">
          <div className={`${containerClass} py-3 text-xs text-muted-foreground`}>
            <Link href="/" className="hover:text-brand">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{title}</span>
          </div>
        </div>
      )}

      {/* Hero */}
      <section
        className="relative border-b border-border bg-cover bg-center min-h-[320px]"
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-foreground/45" />
        <div className={`relative ${containerClass} ${bannerCompact ? "py-8 lg:py-12" : "py-20 lg:py-28"} text-background`}>
          {!hideEyebrow && <div className="font-script text-3xl opacity-90">{eyebrow}</div>}
          <h1 className="mt-2 max-w-2xl font-serif text-4xl font-semibold leading-tight lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-background/85">{intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button className="bg-background px-7 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              {heroCtaText || "Order Free Samples"}
            </button>

          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-b border-border bg-background py-6">
        <div className={`${containerClass} flex flex-wrap items-center justify-around gap-3 text-xs text-foreground/80`}>
          <span>✓ Free XL Samples Next Day</span>
          <span>✓ Price Match Promise</span>
          <span>✓ Reserve &amp; Store for Free</span>
          <span>Excellent ★★★★★ on Trustpilot</span>
        </div>
      </section>

      {promoBanner && (
        <a
          href="/sale"
          className="relative block w-full overflow-hidden bg-[#A6383E] bg-cover bg-center"
          style={{ backgroundImage: "url('https://luxuryflooring.co.uk/media/wysiwyg/promos/bkg_plp_june_26.jpg')" }}
        >
          <div className="absolute inset-0 bg-[#A6383E]/[0.94] mix-blend-multiply" />
          <div className="relative mx-auto flex max-w-[1704px] flex-col items-center justify-evenly gap-5 px-4 py-4 sm:px-6 md:flex-row md:gap-12 md:px-10 md:py-4">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-8 md:gap-12">
              <div className="flex items-center gap-3 bg-white px-4 py-2 shadow-lg sm:px-6 [transform:matrix(1,-0.05,0.05,1,0,0)]">
                <img src="https://luxuryflooring.co.uk/media/wysiwyg/promos/icons/icon_summer_sale_26_01.png" alt="Summer Sale" className="h-auto max-w-[200px] sm:max-w-[230px]" />
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold uppercase leading-tight tracking-[0.051em] text-white sm:text-[32px] lg:text-[41px]">
                  Save Up To <strong>70%</strong>
                </div>
                <div className="text-sm uppercase tracking-[0.08em] text-white/90 sm:text-lg">ON SELECTED LINES</div>
              </div>
            </div>
            <div className="flex flex-col items-center">
              <div className="bg-[#A6383E] px-3 py-1.5 text-center text-white shadow-lg">
                <div className="text-lg font-bold uppercase tracking-wider">GET AN <strong>Extra 10% OFF</strong></div>
              </div>
              <div className="bg-white px-4 py-1.5 shadow-lg">
                <div className="text-base font-semibold uppercase tracking-wider text-[#A6383E]">
                  USE CODE: <strong>SAVE10</strong>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold uppercase tracking-[0.08em] text-white">OFFER ENDS:</div>
              <div className="mt-1 text-sm font-semibold uppercase tracking-wider text-white/80">Shop the sale →</div>
            </div>
          </div>
        </a>
      )}

      {/* Layout: filters + grid */}
      <section className={`${productsFullWidth ? "w-full" : containerClass} gap-10 py-12 ${filters.length > 0 ? "grid lg:grid-cols-[260px_1fr]" : ""}`}>
        {filters.length > 0 && (
          <aside className="space-y-8">
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                {totalCount} products
              </div>
              <h2 className="mt-1 font-serif text-2xl font-semibold">Refine</h2>
            </div>
            {filters.map(f => (
              <div key={f.label}>
                <div className="mb-3 font-serif text-base font-semibold text-brand">{f.label}</div>
                <ul className="space-y-2 text-sm">
                  {f.options.map(o => {
                    const checked = selectedFilters[f.label]?.includes(o) ?? false;
                    return (
                      <li key={o}>
                        <label className="flex cursor-pointer items-center gap-2 text-foreground/80 hover:text-brand">
                          <input
                            type="checkbox"
                            className="accent-brand"
                            checked={checked}
                            onChange={() => toggleFilter(f.label, o)}
                          />
                          {o}
                        </label>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </aside>
        )}

        {/* Product grid */}
        <div className={productsFullWidth ? "mx-auto max-w-[1600px] px-6 lg:px-8" : ""}>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <div className="text-sm text-muted-foreground">
              Showing <span className="font-semibold text-foreground">{visibleProducts.length}</span> of {totalCount}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Sort by:</span>
              <select
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  setVisibleCount(PAGE_SIZE);
                }}
                className="border border-border bg-background px-3 py-1.5 text-sm outline-none focus:border-brand"
              >
                <option>Most popular</option>
                <option>Price: low to high</option>
                <option>Price: high to low</option>
                <option>New arrivals</option>
              </select>
            </div>
          </div>

          {tags && (
            <div className="mb-6 flex flex-wrap gap-2">
              {[...new Set(tags)].map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setActiveTag((current) => (current === t ? null : t));
                    setVisibleCount(PAGE_SIZE);
                  }}
                  aria-pressed={activeTag === t}
                  className={`rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition ${
                    activeTag === t
                      ? "border-brand bg-brand text-background"
                      : "border-border bg-cream text-foreground/80 hover:border-brand hover:text-brand"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          )}

        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map(p => (
              <div key={p.slug} className="group flex flex-col">
                <Link href={`/product/${p.slug}`} className="relative block">
                  <div className="overflow-hidden bg-cream">
                    <img
                      src={p.img}
                      alt={p.name}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                    {p.badge && (
                      <span className="absolute left-3 -top-1 flex size-16 items-center justify-center overflow-hidden rounded-full bg-sale p-1.5 text-center text-[9px] font-semibold uppercase leading-[1.15] tracking-normal text-background">
                        <span className="block min-w-0 break-words">{p.badge}</span>
                      </span>
                    )}
                    <div className="animate absolute right-3 top-3 flex items-start gap-2 rounded border-2 border-[#C8A461] bg-white px-5 py-2.5 shadow w-72">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#C8A461]/10">
                        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#C8A461" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                          <line x1="3" y1="6" x2="21" y2="6" />
                          <path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#202020]">Don't Miss Out!</div>
                        <div className="text-xs text-[#202020]/70">
                          <span className="font-semibold text-[#C8A461]">{productMeters[p.slug]}</span>m² ordered in the last 7 days
                        </div>
                      </div>
                    </div>
                </Link>
                <div className="mt-4 flex flex-1 flex-col text-left">
                  <Link href={`/product/${p.slug}`}>
                    <div className="text-xs uppercase tracking-wider text-muted-foreground">{p.collection}</div>
                    <h3 className="mt-1 font-serif text-lg font-semibold leading-tight group-hover:text-brand">
                      {p.name}
                    </h3>
                  </Link>

                  <div className="mt-3 flex w-full items-center justify-between gap-2">
                    <div className="flex flex-col items-start gap-0">
                      {productRating[p.slug] && (
                        <div className="flex items-center gap-1.5 text-sm">
                          <span className="text-yellow-500 text-lg">{"★".repeat(Math.round(productRating[p.slug].stars))}</span>
                          <span className="font-semibold text-foreground">{productRating[p.slug].stars.toFixed(1)}</span>
                          <span className="text-muted-foreground">({productRating[p.slug].count})</span>
                        </div>
                      )}
                      <span className="text-sm font-bold text-red-600">Stock available</span>
                    </div>

                    <button
                      className="whitespace-nowrap border border-[#435d41] bg-[#435d41] px-6 py-3.5 text-sm font-normal uppercase tracking-wider text-white transition hover:bg-[#364a34] hover:border-[#364a34]"
                      style={{ fontFamily: "'Poppins', 'Helvetica Neue', Helvetica, Arial, sans-serif" }}
                    >
                      Order a free sample
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-10 text-center">
              <button
                onClick={() => setVisibleCount(c => c + PAGE_SIZE)}
                className="border border-[#c8a461] bg-[#c8a461] px-10 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#b89552] hover:border-[#b89552]"
              >
                View more products ({sorted.length - visibleProducts.length} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Editorial inspiration */}
      <section className="bg-cream py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-2">
          <div className="aspect-[4/3] overflow-hidden">
            <img src={lifestyle2} alt="Lifestyle" className="h-full w-full object-cover" loading="lazy" />
          </div>
          <div>
            <div className="font-script text-3xl text-brand">Real homes</div>
            <h2 className="mt-2 font-serif text-4xl font-semibold">See it in a real room first</h2>
            <p className="mt-4 text-foreground/80">
              Order up to 4 free XL samples and try them in your space — natural light, your
              furniture, your taste. We'll deliver next day.
            </p>
            <button className="mt-6 bg-foreground px-7 py-3 text-sm font-semibold uppercase tracking-wider text-background hover:bg-brand">
              Order free samples
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-border bg-background py-16">
        <div className="mx-auto max-w-3xl px-4">
          <div className="mb-10 text-center">
            <div className="font-script text-3xl text-brand">Help me choose</div>
            <h2 className="font-serif text-4xl font-semibold">Frequently asked</h2>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faq.map(item => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-serif text-lg font-semibold">
                  {item.q}
                  <span className="ml-4 text-brand transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-foreground/80">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cross-sell strip */}
      <section className="bg-brand py-12 text-brand-foreground">
        <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 px-4 text-center">
          <img src={lifestyle3} alt="" className="hidden" />
          <div className="font-script text-3xl opacity-90">Need a hand?</div>
          <h2 className="font-serif text-3xl font-semibold">Speak to a flooring specialist</h2>
          <p className="max-w-xl text-brand-foreground/80">
            Free expert advice, 7 days a week — from choosing the right wear layer to working out
            how much you need.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-3">
            <button className="bg-background px-7 py-3 text-sm font-semibold uppercase tracking-wider text-foreground hover:bg-cream">
              Call 0333 577 0025
            </button>
            <button className="border border-background/40 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-brand-foreground hover:bg-background/10">
              Book a consultation
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export const lifestyleImages = { lifestyle1, lifestyle2, lifestyle3 };