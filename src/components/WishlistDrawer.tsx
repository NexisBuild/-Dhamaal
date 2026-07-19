"use client";

import Image from "next/image";
import Link from "next/link";
import { useWishlist } from "./WishlistProvider";
import { useCart } from "./CartProvider";
import { formatPKR } from "@/lib/utils";
import { getProductsBySlugs, type Product } from "@/lib/products";

export default function WishlistDrawer() {
  const { slugs, isOpen, close, toggle } = useWishlist();
  const { add } = useCart();

  const items: Product[] = getProductsBySlugs(slugs);

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/60 transition ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l-2 border-black bg-[#fff8ec] transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-black bg-[#7b2cff] px-5 py-4 text-white">
          <h2 className="font-display text-2xl uppercase">♥ Wishlist</h2>
          <button onClick={close} className="grid h-9 w-9 place-items-center rounded-full border-2 border-black bg-white text-black">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="mt-16 flex flex-col items-center gap-3 text-center">
              <div className="text-6xl">💔</div>
              <p className="font-display text-2xl">No love yet.</p>
              <p className="text-sm text-black/70">Tap the heart on products to save them here.</p>
              <Link href="/shop" onClick={close} className="mt-2 rounded-full border-2 border-black bg-[#c6ff3d] px-5 py-2 font-bold uppercase shadow-brutal">Browse shop</Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((p) => (
                <li key={p.slug} className="flex gap-3 rounded-2xl border-2 border-black bg-white p-3 shadow-brutal">
                  <Link href={`/shop/${p.slug}`} onClick={close} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-black" style={{ background: `linear-gradient(135deg, ${p.bgFrom}, ${p.bgTo})` }}>
                    <Image src={p.imageUrl} alt={p.name} fill className="object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/shop/${p.slug}`} onClick={close} className="font-bold leading-tight hover:text-[#ff2e93]">{p.name}</Link>
                      <button onClick={() => toggle(p.slug)} className="text-[#ff2e93] text-lg" aria-label="Remove from wishlist">♥</button>
                    </div>
                    <p className="text-xs uppercase text-black/60">{p.subcategory} · {p.category}</p>
                    <div className="mt-auto flex items-center justify-between">
                      <span className="font-display text-lg">{formatPKR(p.price)}</span>
                      <button
                        onClick={() => add({ slug: p.slug, name: p.name, price: p.price, imageUrl: p.imageUrl, size: p.sizes[0] ?? "M", color: p.colors[0] ?? "#000", qty: 1 })}
                        className="rounded-full border-2 border-black bg-[#ff2e93] px-3 py-1 text-xs font-bold uppercase text-white"
                      >
                        Add to bag
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </>
  );
}
