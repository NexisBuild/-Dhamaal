import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t-2 border-black bg-[#0a0a0a] text-[#fff8ec]">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-[#c6ff3d] bg-[#ff2e93] font-display text-2xl">
                D
              </span>
              <span className="font-display text-3xl uppercase">Dhamaal</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-[#fff8ec]/70">
              Loud clothing for loud kids. Made in Karachi with too much love and not enough sleep.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase text-[#ffd23f]">Shop</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/shop" className="hover:text-[#c6ff3d]">All Products</Link></li>
              <li><Link href="/shop?cat=tees" className="hover:text-[#c6ff3d]">Tees</Link></li>
              <li><Link href="/shop?cat=jeans" className="hover:text-[#c6ff3d]">Jeans</Link></li>
              <li><Link href="/shop?cat=tees" className="hover:text-[#c6ff3d]">New Drops</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase text-[#ffd23f]">Info</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/about" className="hover:text-[#c6ff3d]">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-[#c6ff3d]">Contact</Link></li>
              <li><span className="text-[#fff8ec]/60">Shipping & Returns</span></li>
              <li><span className="text-[#fff8ec]/60">Size Guide</span></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg uppercase text-[#ffd23f]">Slide Into DMs</h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>📸 @dhamaal.pk</li>
              <li>🎵 tiktok.com/@dhamaal</li>
              <li>📩 hello@dhamaal.pk</li>
              <li>📍 Karachi, PK</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#fff8ec]/20 pt-6 md:flex-row md:items-center">
          <p className="text-xs uppercase tracking-widest text-[#fff8ec]/60">
            © {new Date().getFullYear()} Dhamaal Apparel Co. — All rights reserved.
          </p>
          <p className="font-display text-2xl uppercase text-[#ff2e93]">
            Stay Loud. Stay Local.
          </p>
        </div>
      </div>
    </footer>
  );
}
