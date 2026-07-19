"use client";

import { useState, useMemo } from "react";
import type { Product } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const CATEGORIES = [
  { key: "all", label: "Everything", emoji: "🌈" },
  { key: "tees", label: "Tees", emoji: "👕" },
  { key: "jeans", label: "Jeans", emoji: "👖" },
];

const SORT_OPTIONS = [
  { key: "newest", label: "Newest" },
  { key: "price-asc", label: "Price: Low → High" },
  { key: "price-desc", label: "Price: High → Low" },
  { key: "name", label: "A → Z" },
];

const PRICE_RANGES = [
  { key: "all", label: "All Prices", min: 0, max: Infinity },
  { key: "under2k", label: "Under Rs. 2,000", min: 0, max: 2000 },
  { key: "2k-3k", label: "Rs. 2,000 – 3,000", min: 2000, max: 3000 },
  { key: "3k-5k", label: "Rs. 3,000 – 5,000", min: 3000, max: 5000 },
  { key: "above5k", label: "Above Rs. 5,000", min: 5000, max: Infinity },
];

const ALL_SIZES = ["XS", "S", "M", "L", "XL", "XXL", "26", "28", "30", "32", "34", "36"];

export default function ShopClient({
  initialProducts,
  initialCat,
}: {
  initialProducts: Product[];
  initialCat: string;
}) {
  const [cat, setCat] = useState(initialCat);
  const [sort, setSort] = useState("newest");
  const [priceRange, setPriceRange] = useState("all");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...initialProducts];

    if (cat !== "all") {
      list = list.filter((p) => p.category === cat);
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tagline.toLowerCase().includes(q) || p.subcategory.toLowerCase().includes(q),
      );
    }

    const pr = PRICE_RANGES.find((r) => r.key === priceRange);
    if (pr) {
      list = list.filter((p) => p.price >= pr.min && p.price <= pr.max);
    }

    if (selectedSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s: string) => selectedSizes.includes(s)));
    }

    switch (sort) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break;
      case "price-desc": list.sort((a, b) => b.price - a.price); break;
      case "name": list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    return list;
  }, [initialProducts, cat, sort, priceRange, selectedSizes, search]);

  const toggleSize = (s: string) => {
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  };

  const clearFilters = () => {
    setCat("all"); setSort("newest"); setPriceRange("all"); setSelectedSizes([]); setSearch("");
  };

  const hasActiveFilters = cat !== "all" || priceRange !== "all" || selectedSizes.length > 0 || search.trim() !== "";

  return (
    <>
      <section className="border-b-2 border-black bg-[#c6ff3d]">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#7b2cff]">The Shop</p>
          <h1 className="mt-2 font-display text-5xl uppercase leading-none md:text-8xl">
            All the <span className="inline-block -rotate-2 bg-[#ff2e93] px-3 text-white">heat</span>,<br />zero filler.
          </h1>
          <div className="mt-6 flex max-w-lg">
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="🔍 Search tees, jeans, vibes..." className="w-full rounded-l-full border-2 border-r-0 border-black bg-white px-5 py-3 outline-none focus:border-[#ff2e93]" />
            <button onClick={() => setFiltersOpen((f) => !f)} className={`rounded-r-full border-2 border-black px-5 py-3 font-bold uppercase transition ${filtersOpen ? "bg-black text-[#c6ff3d]" : "bg-[#ffd23f]"}`}>⚙️ Filters</button>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((f) => {
              const active = cat === f.key;
              return (
                <button key={f.key} onClick={() => setCat(f.key)} className={`inline-flex items-center gap-2 rounded-full border-2 border-black px-5 py-2 font-display uppercase transition ${active ? "bg-black text-[#c6ff3d] shadow-brutal" : "bg-white text-black hover:-translate-y-0.5"}`}>
                  <span>{f.emoji}</span>{f.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {filtersOpen && (
        <section className="border-b-2 border-black bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
            <div className="grid gap-6 md:grid-cols-4">
              <div>
                <p className="mb-2 font-display text-sm uppercase tracking-wider">Sort By</p>
                <div className="space-y-1">
                  {SORT_OPTIONS.map((s) => (
                    <button key={s.key} onClick={() => setSort(s.key)} className={`block w-full rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition ${sort === s.key ? "border-black bg-black text-[#c6ff3d]" : "border-black/20 hover:border-black"}`}>{s.label}</button>
                  ))}
                </div>
              </div>
              <div>
                <p className="mb-2 font-display text-sm uppercase tracking-wider">Price Range</p>
                <div className="space-y-1">
                  {PRICE_RANGES.map((r) => (
                    <button key={r.key} onClick={() => setPriceRange(r.key)} className={`block w-full rounded-xl border-2 px-3 py-2 text-left text-sm font-bold transition ${priceRange === r.key ? "border-black bg-[#ff2e93] text-white" : "border-black/20 hover:border-black"}`}>{r.label}</button>
                  ))}
                </div>
              </div>
              <div className="md:col-span-2">
                <p className="mb-2 font-display text-sm uppercase tracking-wider">Available Sizes</p>
                <div className="flex flex-wrap gap-2">
                  {ALL_SIZES.map((s) => (
                    <button key={s} onClick={() => toggleSize(s)} className={`rounded-xl border-2 px-3 py-2 text-sm font-bold transition ${selectedSizes.includes(s) ? "border-black bg-[#ffd23f] shadow-brutal" : "border-black/20 hover:border-black"}`}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="mt-4 rounded-full border-2 border-black bg-[#ff2e93] px-4 py-2 text-sm font-bold uppercase text-white">✕ Clear all filters</button>
            )}
          </div>
        </section>
      )}

      <section className="border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
          <p className="text-sm font-bold uppercase text-black/60">{filtered.length} product{filtered.length !== 1 ? "s" : ""} found</p>
          {!filtersOpen && <button onClick={() => setFiltersOpen(true)} className="text-sm font-bold uppercase text-[#7b2cff] underline">Show filters</button>}
        </div>
      </section>

      <section className="bg-[#fff8ec]">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          {filtered.length === 0 ? (
            <div className="rounded-3xl border-2 border-black bg-white p-12 text-center shadow-brutal">
              <p className="text-6xl">😅</p>
              <p className="mt-4 font-display text-3xl uppercase">Nothing matched.</p>
              <p className="mt-2 text-black/60">Try tweaking your filters or search term.</p>
              <button onClick={clearFilters} className="mt-4 rounded-full border-2 border-black bg-[#c6ff3d] px-5 py-2 font-bold uppercase shadow-brutal">Clear filters</button>
            </div>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
