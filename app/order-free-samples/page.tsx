"use client";

import Link from "next/link";

import { useState, useMemo } from "react";
import { getAllProducts } from "@/lib/products";
import type { ProductDetail } from "@/lib/products";
const heroBg = "/images/floor-bg.jpg";

const PRICE_RANGES = [
  { label: "Under $30", min: 0, max: 30 },
  { label: "$30 - $50", min: 30, max: 50 },
  { label: "$50 - $80", min: 50, max: 80 },
  { label: "$80 - $100", min: 80, max: 100 },
  { label: "Over $100", min: 100, max: Infinity },
];

const FLOORING_TYPES = [
  "Luxury Vinyl (LVT)",
  "Engineered Wood",
  "Solid Wood",
  "Parquet",
  "Laminate",
];

const COLLECTIONS = [
  "Aqualock", "Verona", "StoneCore", "Riverbed",
  "Painswick", "Studley", "Elgin", "Cotswold",
  "Heritage", "Country Estate", "Mont-Royal",
  "Highland", "Urban", "Versatile",
];

type Filters = {
  price: string[];
  type: string[];
  collection: string[];
};

function SamplesPage() {
  const allProducts = useMemo(() => getAllProducts(), []);
  const [filters, setFilters] = useState<Filters>({ price: [], type: [], collection: [] });
  const [sort, setSort] = useState("recommended");
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const toggleFilter = (group: keyof Filters, value: string) => {
    setFilters((prev) => {
      const current = prev[group];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [group]: next };
    });
    setVisibleCount(12);
  };

  const clearFilters = () => {
    setFilters({ price: [], type: [], collection: [] });
    setVisibleCount(12);
  };

  const hasActiveFilters = filters.price.length > 0 || filters.type.length > 0 || filters.collection.length > 0;

  const filtered = useMemo(() => {
    let result = [...allProducts];

    if (filters.type.length > 0) {
      result = result.filter((p) => filters.type.includes(p.category));
    }
    if (filters.collection.length > 0) {
      result = result.filter((p) => filters.collection.includes(p.collection));
    }
    if (filters.price.length > 0) {
      result = result.filter((p) =>
        filters.price.some((range) => {
          const r = PRICE_RANGES.find((pr) => pr.label === range);
          if (!r) return false;
          return p.price >= r.min && p.price < r.max;
        })
      );
    }

    switch (sort) {
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "name": result.sort((a, b) => a.name.localeCompare(b.name)); break;
      default: break;
    }

    return result;
  }, [allProducts, filters, sort]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <div className="bg-white text-foreground">
      {/* Breadcrumb */}
      <div className="border-b border-border bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-3 text-xs text-muted-foreground">
          <Link href="/" className="hover:text-brand">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">Order Free Samples</span>
        </div>
      </div>

      {/* Hero */}
      <section className="relative border-b border-border bg-cover bg-center" style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="absolute inset-0 bg-foreground/45" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 lg:py-16 text-background">
          <h1 className="font-serif text-4xl font-semibold leading-tight lg:text-5xl">
            Order Your Unlimited Free Samples
          </h1>
          <p className="mt-4 max-w-2xl text-background/85 text-sm lg:text-base">
            Samples are 100% free with no limit on how many you can order. Free delivery included — order today for next-day delivery.
            Browse our full range below and add your favourites to your sample cart.
          </p>
        </div>
      </section>

      {/* Mobile filter bar */}
      <div className="border-b border-border bg-background lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="flex items-center gap-2 text-sm font-medium text-foreground/80"
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>
            Filters{hasActiveFilters && ` (${filters.price.length + filters.type.length + filters.collection.length})`}
          </button>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-border bg-white px-3 py-1.5 text-sm outline-none"
          >
            <option value="recommended">Recommended</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A-Z</option>
          </select>
        </div>
        {mobileFiltersOpen && (
          <div className="border-t border-border px-4 py-4">
            <MobileFilters
              filters={filters}
              toggleFilter={toggleFilter}
              clearFilters={clearFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        )}
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="lg:grid lg:grid-cols-[260px_1fr] lg:gap-10">
          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <div className="sticky top-4">
              <h3 className="mb-4 font-semibold uppercase tracking-wider text-sm">Filters</h3>
              <FilterGroup
                title="Flooring Type"
                options={FLOORING_TYPES}
                selected={filters.type}
                onChange={(v) => toggleFilter("type", v)}
              />
              <FilterGroup
                title="Price"
                options={PRICE_RANGES.map((r) => r.label)}
                selected={filters.price}
                onChange={(v) => toggleFilter("price", v)}
              />
              <FilterGroup
                title="Collection"
                options={COLLECTIONS}
                selected={filters.collection}
                onChange={(v) => toggleFilter("collection", v)}
              />
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="mt-4 text-xs font-semibold uppercase tracking-wider text-brand hover:text-brand/80"
                >
                  Clear all
                </button>
              )}
            </div>
          </aside>

          {/* Product area */}
          <div>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                {filtered.length} {filtered.length === 1 ? "product" : "products"} found
              </p>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="hidden border border-border bg-white px-3 py-1.5 text-sm outline-none lg:block"
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>

            {visible.length === 0 ? (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">No products match your filters.</p>
                <button onClick={clearFilters} className="mt-2 text-sm font-semibold text-brand hover:underline">
                  Clear all filters
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {visible.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
                {hasMore && (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setVisibleCount((c) => c + 12)}
                      className="border border-[#c8a461] bg-[#c8a461] px-10 py-3 text-sm font-semibold uppercase tracking-wider text-white transition hover:bg-[#b89552]"
                    >
                      View more products ({filtered.length - visible.length} remaining)
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({
  title,
  options,
  selected,
  onChange,
}: {
  title: string;
  options: string[];
  selected: string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="mb-6">
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-foreground/70">{title}</h4>
      <div className="space-y-1.5">
        {options.map((opt) => {
          const count = 0;
          return (
            <label key={opt} className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => onChange(opt)}
                className="size-3.5 accent-brand"
              />
              <span className="text-sm text-foreground/80 group-hover:text-foreground">{opt}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

function MobileFilters({
  filters,
  toggleFilter,
  clearFilters,
  hasActiveFilters,
}: {
  filters: Filters;
  toggleFilter: (group: keyof Filters, value: string) => void;
  clearFilters: () => void;
  hasActiveFilters: boolean;
}) {
  return (
    <div>
      <FilterGroup title="Flooring Type" options={FLOORING_TYPES} selected={filters.type} onChange={(v) => toggleFilter("type", v)} />
      <FilterGroup title="Price" options={PRICE_RANGES.map((r) => r.label)} selected={filters.price} onChange={(v) => toggleFilter("price", v)} />
      <FilterGroup title="Collection" options={COLLECTIONS} selected={filters.collection} onChange={(v) => toggleFilter("collection", v)} />
      {hasActiveFilters && (
        <button onClick={clearFilters} className="mt-2 text-xs font-semibold uppercase tracking-wider text-brand">
          Clear all
        </button>
      )}
    </div>
  );
}

function ProductCard({ product }: { product: ProductDetail }) {
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block"
    >
      <div className="relative overflow-hidden bg-cream">
        {!imgLoaded && (
          <div className="aspect-[4/3] animate-pulse bg-muted" />
        )}
        <img
          src={product.images[0]}
          alt={product.name}
          className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${imgLoaded ? "block" : "hidden"}`}
          onLoad={() => setImgLoaded(true)}
          loading="lazy"
        />
        {product.badge && (
          <span className="absolute left-2 top-2 rounded-sm bg-white/90 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-sm">
            {product.badge}
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-medium leading-tight text-foreground/90 group-hover:text-brand transition-colors">
          {product.name}
        </h3>
        <div className="mt-1.5 flex items-center gap-1.5">
          {product.was ? (
            <>
              <span className="text-sm font-semibold text-foreground">${product.price.toFixed(2)}</span>
              <span className="text-xs text-muted-foreground line-through">${product.was.toFixed(2)}</span>
              <span className="text-[10px] font-semibold text-sale">Save {Math.round((1 - product.price / product.was) * 100)}%</span>
            </>
          ) : (
            <span className="text-sm font-semibold text-foreground">From ${product.price.toFixed(2)}</span>
          )}
        </div>
        {product.specs && product.specs.length > 0 && (
          <div className="mt-1 text-[11px] text-muted-foreground">
            {product.specs.slice(0, 2).map((s) => (
              <span key={s.label} className="mr-2">
                {s.label}: {s.value}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

export default SamplesPage;
