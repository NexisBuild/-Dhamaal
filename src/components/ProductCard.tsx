"use client";

import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { formatPKR } from "@/lib/utils";
import { useWishlist } from "./WishlistProvider";

const TILT = ["-rotate-2", "rotate-1", "-rotate-1", "rotate-2"];

export default function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const tilt = TILT[index % TILT.length];
  const { has, toggle } = useWishlist();
  const wishlisted = has(product.slug);

  return (
    <div className={`group relative ${tilt} transition-transform hover:rotate-0 hover:-translate-y-1`}>
      <Link href={`/shop/${product.slug}`} className="block">
        <div
          className="relative overflow-hidden rounded-3xl border-2 border-black shadow-brutal-lg"
          style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}
        >
          {product.badge && (
            <span className="absolute left-3 top-3 z-10 rounded-full border-2 border-black bg-black px-3 py-1 font-display text-xs uppercase tracking-wide text-[#c6ff3d]">
              {product.badge}
            </span>
          )}
          <span className="absolute right-3 top-3 z-10 rounded-full border-2 border-black bg-white px-3 py-1 text-xs font-bold uppercase">
            {product.subcategory}
          </span>
          <div className="relative aspect-square">
            <Image
              src={product.imageUrl} alt={product.name} fill
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
          </div>
          <div className="flex items-center gap-1 bg-white/95 px-3 py-2 backdrop-blur">
            {product.colors.slice(0, 4).map((c: string, i: number) => (
              <span key={i} className="h-4 w-4 rounded-full border-2 border-black" style={{ backgroundColor: c }} />
            ))}
            <span className="ml-auto text-xs font-bold uppercase text-black/60">{product.sizes.length} sizes</span>
          </div>
        </div>
      </Link>

      <button
        onClick={(e) => { e.preventDefault(); toggle(product.slug); }}
        aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        className={`absolute left-3 z-20 grid h-9 w-9 place-items-center rounded-full border-2 border-black text-lg transition ${
          wishlisted ? "bg-[#ff2e93] text-white shadow-brutal" : "bg-white/90 text-black/50 hover:text-[#ff2e93] hover:bg-white"
        }`}
        style={{ top: product.badge ? "3.5rem" : "0.75rem" }}
      >
        {wishlisted ? "♥" : "♡"}
      </button>

      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <Link href={`/shop/${product.slug}`}>
          <h3 className="font-display text-lg leading-tight uppercase hover:text-[#ff2e93]">{product.name}</h3>
          <p className="text-xs text-black/60">{product.tagline}</p>
        </Link>
        <div className="text-right">
          <p className="font-display text-lg">{formatPKR(product.price)}</p>
          {product.compareAtPrice && (
            <p className="text-xs text-black/50 line-through">{formatPKR(product.compareAtPrice)}</p>
          )}
        </div>
      </div>
    </div>
  );
}
