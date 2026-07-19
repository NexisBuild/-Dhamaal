"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { useWishlist } from "./WishlistProvider";
import CartDrawer from "./CartDrawer";
import WishlistDrawer from "./WishlistDrawer";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/shop?cat=tees", label: "Tees" },
  { href: "/shop?cat=jeans", label: "Jeans" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const { count, open: openCart } = useCart();
  const { count: wishCount, open: openWish } = useWishlist();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link href="/" className="flex items-center gap-2">
            <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-black bg-[#ff2e93] font-display text-2xl text-white shadow-brutal">
              D
            </span>
            <span className="font-display text-2xl uppercase leading-none tracking-tight md:text-3xl">
              Dhamaal
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="rounded-full px-3 py-1.5 text-sm font-bold uppercase tracking-wide transition hover:bg-black hover:text-[#c6ff3d]"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Wishlist button */}
            <button
              onClick={openWish}
              className="relative inline-flex items-center gap-1 rounded-full border-2 border-black bg-[#7b2cff] px-3 py-2 text-sm font-bold uppercase text-white shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <span>♥</span>
              <span className="hidden sm:inline">Wishlist</span>
              {wishCount > 0 && (
                <span className="grid h-5 min-w-5 place-items-center rounded-full bg-[#ffd23f] px-1.5 text-xs text-black">
                  {wishCount}
                </span>
              )}
            </button>

            {/* Cart button */}
            <button
              onClick={openCart}
              className="relative inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#ffd23f] px-4 py-2 text-sm font-bold uppercase shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              <span>🛒</span>
              <span className="hidden sm:inline">Cart</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-black px-1.5 text-xs text-white">
                {count}
              </span>
            </button>

            <button
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-black md:hidden"
              onClick={() => setMobileOpen((s) => !s)}
              aria-label="Menu"
            >
              <span className="text-2xl leading-none">{mobileOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="border-t-2 border-black bg-[#fff8ec] md:hidden">
            <div className="flex flex-col p-3">
              {links.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-base font-bold uppercase hover:bg-black hover:text-[#c6ff3d]"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>
      <CartDrawer />
      <WishlistDrawer />
    </>
  );
}
