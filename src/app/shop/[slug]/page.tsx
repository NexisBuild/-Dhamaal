import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { formatPKR } from "@/lib/utils";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const all = getAllProducts();
  const related = all.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  return (
    <>
      <div className="border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-4 py-3 text-xs font-bold uppercase md:px-8">
          <Link href="/" className="hover:text-[#ff2e93]">Home</Link><span>/</span>
          <Link href="/shop" className="hover:text-[#ff2e93]">Shop</Link><span>/</span>
          <Link href={`/shop?cat=${product.category}`} className="hover:text-[#ff2e93]">{product.category}</Link><span>/</span>
          <span className="text-black/60">{product.name}</span>
        </div>
      </div>

      <section className="border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 md:grid-cols-2 md:px-8 md:py-14">
          <div>
            <div className="relative aspect-square overflow-hidden rounded-[32px] border-2 border-black shadow-brutal-lg" style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}>
              {product.badge && (
                <span className="absolute left-4 top-4 z-10 rounded-full border-2 border-black bg-black px-4 py-1.5 font-display text-sm uppercase text-[#c6ff3d]">{product.badge}</span>
              )}
              {discount > 0 && (
                <span className="absolute right-4 top-4 z-10 grid h-20 w-20 place-items-center rounded-full border-2 border-black bg-[#ffd23f] font-display uppercase leading-tight shadow-brutal">
                  <span className="text-center text-sm">-{discount}%<br />OFF</span>
                </span>
              )}
              <Image src={product.imageUrl} alt={product.name} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-3 grid grid-cols-4 gap-3">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className={`relative aspect-square overflow-hidden rounded-2xl border-2 ${i === 0 ? "border-black shadow-brutal" : "border-black/30"}`} style={{ background: `linear-gradient(135deg, ${product.bgFrom}, ${product.bgTo})` }}>
                  <Image src={product.imageUrl} alt="" fill sizes="15vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="font-display text-sm uppercase tracking-widest text-[#ff2e93]">{product.category} · {product.subcategory}</p>
            <h1 className="mt-2 font-display text-4xl uppercase leading-[0.95] md:text-6xl">{product.name}</h1>
            <p className="mt-2 text-lg italic text-black/70">&ldquo;{product.tagline}&rdquo;</p>
            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-4xl">{formatPKR(product.price)}</span>
              {product.compareAtPrice && (
                <>
                  <span className="text-lg text-black/50 line-through">{formatPKR(product.compareAtPrice)}</span>
                  <span className="rounded-full border-2 border-black bg-[#c6ff3d] px-3 py-0.5 text-xs font-bold uppercase">Save {discount}%</span>
                </>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2 text-xs font-bold uppercase text-black/70">
              <span className="inline-block h-2 w-2 rounded-full bg-green-500" />In stock — {product.stock} left · ships in 24h
            </div>
            <div className="my-6 h-0.5 w-full bg-black/10" />
            <AddToCartButton product={product} />
            <div className="my-6 h-0.5 w-full bg-black/10" />
            <div>
              <h3 className="font-display text-xl uppercase">The Details</h3>
              <p className="mt-2 text-black/70">{product.description}</p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
              {[
                { k: "Fabric", v: "240 GSM Cotton" },
                { k: "Fit", v: product.subcategory },
                { k: "Print", v: "Screen" },
                { k: "Origin", v: "Made in PK" },
              ].map((d) => (
                <div key={d.k} className="rounded-xl border-2 border-black bg-white p-3">
                  <p className="text-xs uppercase text-black/50">{d.k}</p>
                  <p className="font-bold">{d.v}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-[#00e0ff]">
          <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
            <h2 className="font-display text-4xl uppercase md:text-6xl">
              You might also <span className="bg-black px-2 text-[#c6ff3d]">rock</span>
            </h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
