import Image from "next/image";
import Link from "next/link";
import { getAllProducts, getFeaturedProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = getFeaturedProducts();
  const all = getAllProducts();
  const teeCount = all.filter((p) => p.category === "tees").length;
  const jeansCount = all.filter((p) => p.category === "jeans").length;

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b-2 border-black bg-[#ff2e93]">
        <div className="absolute inset-0 bg-halftone opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-2 md:items-center md:px-8 md:py-20">
          <div className="relative z-10 text-white">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#c6ff3d] px-4 py-1 font-display text-sm uppercase text-black shadow-brutal">
              🇵🇰 Karachi → The World
            </span>
            <h1 className="mt-4 font-display text-[clamp(3rem,9vw,6.5rem)] uppercase leading-[0.9] text-white">
              Loud clothes<br />
              <span className="inline-block -rotate-2 rounded-2xl bg-black px-3 text-[#c6ff3d] shadow-brutal">for loud</span> kids.
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/90">
              Graphic tees, funky jeans and general chaos. Made in Pakistan, built for the desi Gen Z that never shuts up.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="rounded-full border-2 border-black bg-[#ffd23f] px-7 py-3 font-display text-lg uppercase text-black shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none">Shop the drop →</Link>
              <Link href="/about" className="rounded-full border-2 border-black bg-white px-7 py-3 font-display text-lg uppercase text-black shadow-brutal">Our story</Link>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm">
              <div><p className="font-display text-3xl">50K+</p><p className="uppercase tracking-wide text-white/80">Gang Members</p></div>
              <div className="h-10 w-px bg-white/40" />
              <div><p className="font-display text-3xl">4.9★</p><p className="uppercase tracking-wide text-white/80">1.2k Reviews</p></div>
              <div className="h-10 w-px bg-white/40" />
              <div><p className="font-display text-3xl">24h</p><p className="uppercase tracking-wide text-white/80">Karachi Delivery</p></div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 -top-6 -z-10 h-40 w-40 rounded-full bg-[#c6ff3d]" />
            <div className="absolute -right-4 bottom-8 -z-10 h-32 w-32 rounded-full bg-[#00e0ff]" />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[36px] border-2 border-black shadow-brutal-lg">
              <Image src="/images/hero.webp" alt="Dhamaal streetwear editorial" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <div className="absolute bottom-4 left-4 rounded-2xl border-2 border-black bg-white/95 px-4 py-2 font-display text-sm uppercase shadow-brutal">SS26 · DROP 01</div>
              <div className="absolute right-4 top-4 grid h-24 w-24 place-items-center rounded-full border-2 border-black bg-[#ffd23f] font-display text-xs uppercase leading-tight shadow-brutal spin-slow"><span className="text-center">New<br />drop<br />★★★</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY TILES */}
      <section className="border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-[#ff2e93]">Categories</p>
              <h2 className="font-display text-4xl uppercase md:text-6xl">Pick your poison</h2>
            </div>
            <Link href="/shop" className="text-sm font-bold uppercase underline">See everything →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Link href="/shop?cat=tees" className="group relative overflow-hidden rounded-[32px] border-2 border-black bg-[#c6ff3d] p-8 shadow-brutal-lg transition hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-full w-1/2 bg-halftone opacity-20" />
              <p className="font-display text-sm uppercase tracking-widest">01 · Tops</p>
              <h3 className="mt-2 font-display text-6xl uppercase leading-none md:text-7xl">Graphic<br />Tees</h3>
              <p className="mt-3 max-w-sm text-black/70">Loud prints, heavy cotton, boxy fits. From Urdu type to truck art remixes.</p>
              <div className="mt-6 flex items-center gap-2 font-bold uppercase">Shop {teeCount} styles <span className="text-2xl">→</span></div>
              <div className="pointer-events-none absolute -bottom-8 -right-8 h-52 w-52 rounded-full border-2 border-black bg-[#ff2e93] transition group-hover:scale-110" />
            </Link>
            <Link href="/shop?cat=jeans" className="group relative overflow-hidden rounded-[32px] border-2 border-black bg-[#00e0ff] p-8 shadow-brutal-lg transition hover:-translate-y-1">
              <div className="absolute right-0 top-0 h-full w-1/2 bg-halftone opacity-20" />
              <p className="font-display text-sm uppercase tracking-widest">02 · Bottoms</p>
              <h3 className="mt-2 font-display text-6xl uppercase leading-none md:text-7xl">Funky<br />Jeans</h3>
              <p className="mt-3 max-w-sm text-black/70">Baggy, skinny, cargo, mom-fit. Every silhouette your fit pic needs.</p>
              <div className="mt-6 flex items-center gap-2 font-bold uppercase">Shop {jeansCount} styles <span className="text-2xl">→</span></div>
              <div className="pointer-events-none absolute -bottom-8 -right-8 h-52 w-52 rounded-full border-2 border-black bg-[#ffd23f] transition group-hover:scale-110" />
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED */}
      <section className="border-b-2 border-black bg-[#7b2cff] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-display text-sm uppercase tracking-widest text-[#c6ff3d]">🔥 Trending</p>
              <h2 className="font-display text-4xl uppercase md:text-6xl">The heat rack</h2>
            </div>
            <Link href="/shop" className="rounded-full border-2 border-black bg-[#ffd23f] px-5 py-2 font-bold uppercase text-black shadow-brutal">View all</Link>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="border-b-2 border-black bg-[#ffd23f]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-5 md:px-8">
          <div className="md:col-span-2">
            <p className="font-display text-sm uppercase tracking-widest text-[#ff2e93]">Manifesto</p>
            <h2 className="mt-2 font-display text-5xl uppercase leading-[0.95] md:text-7xl">We&apos;re not<br />here to<br /><span className="bg-black px-2 text-[#c6ff3d]">fit in.</span></h2>
          </div>
          <div className="grid gap-4 md:col-span-3 md:grid-cols-2">
            {[
              { icon: "🎨", title: "Locally printed", body: "Every piece screen-printed by hand in Karachi and Lahore. Small runs, big personality." },
              { icon: "🧵", title: "Heavy fabric", body: "240 GSM cotton tees & real-weight denim. Built to last through mosh pits and monsoon." },
              { icon: "🌍", title: "Ships worldwide", body: "From Gulberg to Brooklyn. Trackable global shipping, no drama." },
              { icon: "💸", title: "COD in Pakistan", body: "Pay when you get it. Because trust matters, and so does your rent." },
            ].map((f) => (
              <div key={f.title} className="rounded-2xl border-2 border-black bg-white p-5 shadow-brutal">
                <div className="text-3xl">{f.icon}</div>
                <p className="mt-2 font-display text-xl uppercase">{f.title}</p>
                <p className="mt-1 text-sm text-black/70">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="border-b-2 border-black bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#c6ff3d]">The Gang</p>
          <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-7xl">Join the <span className="text-[#ff2e93]">Dhamaal</span><br />list.</h2>
          <p className="mx-auto mt-4 max-w-lg text-white/70">Early access to drops, secret discount codes and zero spam. We&apos;re annoying elsewhere, promise.</p>
          <form className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input type="email" required placeholder="you@theculture.com" className="flex-1 rounded-full border-2 border-[#c6ff3d] bg-black px-5 py-3 text-white placeholder-white/40 outline-none focus:border-[#ff2e93]" />
            <button type="submit" className="rounded-full border-2 border-black bg-[#c6ff3d] px-6 py-3 font-display uppercase text-black shadow-brutal-hot">Sign me up</button>
          </form>
        </div>
      </section>
    </>
  );
}
