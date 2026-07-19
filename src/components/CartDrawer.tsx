"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { items, isOpen, close, remove, subtotal, clear, updateQty } = useCart();

  return (
    <>
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-black/60 transition ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l-2 border-black bg-[#fff8ec] transition-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b-2 border-black bg-[#ff2e93] px-5 py-4 text-white">
          <h2 className="font-display text-2xl uppercase">Your Loot</h2>
          <button
            onClick={close}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-black bg-white text-black"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="mt-16 flex flex-col items-center gap-3 text-center">
              <div className="text-6xl">🛍️</div>
              <p className="font-display text-2xl">Empty. So sad.</p>
              <p className="text-sm text-black/70">Add some heat to your bag.</p>
              <Link
                href="/shop"
                onClick={close}
                className="mt-2 rounded-full border-2 border-black bg-[#c6ff3d] px-5 py-2 font-bold uppercase shadow-brutal"
              >
                Start shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-3">
              {items.map((it, i) => (
                <li
                  key={`${it.slug}-${it.size}-${it.color}-${i}`}
                  className="flex gap-3 rounded-2xl border-2 border-black bg-white p-3 shadow-brutal"
                >
                  <Link href={`/shop/${it.slug}`} onClick={close} className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 border-black bg-[#ffd23f]">
                    <Image
                      src={it.imageUrl}
                      alt={it.name}
                      fill
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link href={`/shop/${it.slug}`} onClick={close} className="font-bold leading-tight hover:text-[#ff2e93]">{it.name}</Link>
                      <button
                        onClick={() => remove(it.slug, it.size, it.color)}
                        className="text-black/50 hover:text-[#ff2e93]"
                        aria-label="Remove"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-xs uppercase text-black/60">
                      Size {it.size} · <span className="inline-block h-2 w-2 rounded-full align-middle" style={{ background: it.color }} />
                    </p>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => updateQty(it.slug, it.size, it.color, Math.max(1, it.qty - 1))}
                          className="grid h-6 w-6 place-items-center rounded-md border border-black/30 text-sm hover:bg-black/5"
                        >−</button>
                        <span className="min-w-4 text-center text-sm font-bold">{it.qty}</span>
                        <button
                          onClick={() => updateQty(it.slug, it.size, it.color, it.qty + 1)}
                          className="grid h-6 w-6 place-items-center rounded-md border border-black/30 text-sm hover:bg-black/5"
                        >+</button>
                      </div>
                      <p className="font-display text-lg">Rs. {(it.price * it.qty).toLocaleString("en-PK")}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-2 border-black bg-white p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-xl uppercase">Subtotal</span>
              <span className="font-display text-2xl">Rs. {subtotal.toLocaleString("en-PK")}</span>
            </div>
            <p className="mt-1 text-xs text-black/60">Shipping & taxes calculated at checkout.</p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={clear}
                className="rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-bold uppercase"
              >
                Clear
              </button>
              <Link
                href="/checkout"
                onClick={close}
                className="flex-1 rounded-full border-2 border-black bg-[#0a0a0a] px-4 py-3 text-center font-display text-lg uppercase text-[#c6ff3d] shadow-brutal-hot transition hover:bg-[#1a1a1a]"
              >
                Checkout →
              </Link>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
