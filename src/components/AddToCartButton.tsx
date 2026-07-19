"use client";

import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState(product.sizes[0] ?? "M");
  const [color, setColor] = useState(product.colors[0] ?? "#000");
  const [qty, setQty] = useState(1);

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 font-display text-sm uppercase tracking-wider">Color</p>
        <div className="flex flex-wrap gap-2">
          {product.colors.map((c: string) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-label={`Color ${c}`}
              className={`h-10 w-10 rounded-full border-2 transition ${
                color === c ? "border-black ring-4 ring-[#ff2e93] ring-offset-2 ring-offset-[#fff8ec]" : "border-black/40 hover:border-black"
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-baseline justify-between">
          <p className="font-display text-sm uppercase tracking-wider">Size</p>
          <button className="text-xs font-bold uppercase underline">Size Guide</button>
        </div>
        <div className="flex flex-wrap gap-2">
          {product.sizes.map((s: string) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`min-w-12 rounded-xl border-2 border-black px-3 py-2 font-bold uppercase transition ${
                size === s ? "bg-black text-[#c6ff3d] shadow-brutal" : "bg-white hover:-translate-y-0.5"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center rounded-full border-2 border-black bg-white shadow-brutal">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-11 w-11 place-items-center text-xl" aria-label="Decrease">−</button>
          <span className="min-w-8 text-center font-display text-lg">{qty}</span>
          <button onClick={() => setQty((q) => q + 1)} className="grid h-11 w-11 place-items-center text-xl" aria-label="Increase">+</button>
        </div>
        <button
          onClick={() => add({ slug: product.slug, name: product.name, price: product.price, imageUrl: product.imageUrl, size, color, qty })}
          className="flex-1 rounded-full border-2 border-black bg-[#ff2e93] px-6 py-3 font-display text-lg uppercase text-white shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          Add to Bag 🛒
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold uppercase">
        <div className="rounded-xl border-2 border-black bg-[#ffd23f] px-2 py-2">🚚 Free shipping</div>
        <div className="rounded-xl border-2 border-black bg-[#c6ff3d] px-2 py-2">💵 COD available</div>
        <div className="rounded-xl border-2 border-black bg-[#00e0ff] px-2 py-2">↩️ Easy returns</div>
      </div>
    </div>
  );
}
