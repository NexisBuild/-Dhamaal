import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "About — Dhamaal",
  description: "The story behind Dhamaal — Pakistan's loudest streetwear label.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b-2 border-black bg-[#7b2cff] text-white">
        <div className="absolute inset-0 bg-halftone opacity-20" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#ffd23f] px-4 py-1 font-display text-sm uppercase text-black shadow-brutal">
              Est. 2023 · Karachi
            </span>
            <h1 className="mt-4 font-display text-[clamp(2.75rem,8vw,6rem)] uppercase leading-[0.9]">
              We started<br />in a garage.<br />
              <span className="inline-block -rotate-2 bg-[#c6ff3d] px-3 text-black">Still are.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-white/90">
              Dhamaal was born when three friends in Karachi realised the tees they actually wanted didn&apos;t exist yet. So they made them. Then their cousins wanted some. Then TikTok happened.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -left-8 -top-6 -z-10 h-40 w-40 rounded-full bg-[#ff2e93]" />
            <div className="relative aspect-square w-full overflow-hidden rounded-[36px] border-2 border-black shadow-brutal-lg">
              <Image src="/images/about.webp" alt="Dhamaal studio" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-b-2 border-black bg-[#ffd23f]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-12 md:grid-cols-4 md:px-8">
          {[
            { n: "2023", l: "Year One" },
            { n: "50K", l: "Gang Members" },
            { n: "12", l: "Cities Shipped" },
            { n: "100%", l: "Made in PK" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl border-2 border-black bg-white p-6 text-center shadow-brutal">
              <p className="font-display text-4xl md:text-6xl">{s.n}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-black/60">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="border-b-2 border-black bg-[#fff8ec]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 md:grid-cols-3 md:px-8">
          <div className="md:col-span-1">
            <p className="font-display text-sm uppercase tracking-widest text-[#ff2e93]">Our Story</p>
            <h2 className="mt-2 font-display text-5xl uppercase leading-none">The messy origin.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-black/80 md:col-span-2">
            <p>
              We grew up in a Pakistan that global fashion completely ignored. Rickshaw graphics on tourist mugs. Urdu type used as decor by people who couldn&apos;t read it. Streetwear made for New York, not Nazimabad. Something had to give.
            </p>
            <p>
              <span className="bg-[#c6ff3d] px-1">Dhamaal is Urdu for &ldquo;a beautiful chaos&rdquo;</span> — a party, a scene, a wild moment. That&apos;s the energy we&apos;re bottling: truck art, cassette culture, cricket-street celebrations, dhaba philosophy, and late-night Instagram memes. All of it, on a heavyweight cotton tee.
            </p>
            <p>
              We print small runs so nothing feels mass-produced. We use local tailors and screen-printers because our aunties raised us right. And we ship worldwide because desis are everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b-2 border-black bg-[#ff2e93] text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#c6ff3d]">What We Stand For</p>
          <h2 className="mt-2 font-display text-5xl uppercase leading-none md:text-7xl">Four things<br />we won&apos;t budge on.</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { emoji: "🇵🇰", title: "Local First", body: "Fabric, print, stitch — all Pakistani. Your fit fuels real families." },
              { emoji: "🌱", title: "Small Runs", body: "Fewer pieces, deeper love. If it sells out, it sells out." },
              { emoji: "🎤", title: "Loud Voices", body: "We collab with Pakistani illustrators, poets and rappers. No boring collabs." },
              { emoji: "💯", title: "Real Prices", body: "No markup for the vibe. Just what it costs to make it well." },
            ].map((v) => (
              <div key={v.title} className="rounded-2xl border-2 border-black bg-[#fff8ec] p-6 text-black shadow-brutal">
                <div className="text-4xl">{v.emoji}</div>
                <p className="mt-3 font-display text-2xl uppercase">{v.title}</p>
                <p className="mt-1 text-sm text-black/70">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="border-b-2 border-black bg-[#c6ff3d]">
        <div className="mx-auto max-w-7xl px-4 py-16 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#7b2cff]">The Trio</p>
          <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">Meet the mess-makers.</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { name: "Zainab", role: "Creative Director", color: "#ff2e93", emoji: "🎨", bio: "Designs everything, argues about kerning at 3am." },
              { name: "Hamza", role: "Production Head", color: "#00e0ff", emoji: "🧵", bio: "Knows every screen-printer in Karachi by first name." },
              { name: "Alina", role: "Community & Ops", color: "#ffd23f", emoji: "📣", bio: "Runs the socials, replies to your DMs, ships your order." },
            ].map((p) => (
              <div key={p.name} className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg">
                <div
                  className="grid aspect-square w-full place-items-center rounded-2xl border-2 border-black text-8xl"
                  style={{ background: p.color }}
                >
                  {p.emoji}
                </div>
                <p className="mt-4 font-display text-3xl uppercase">{p.name}</p>
                <p className="text-sm font-bold uppercase tracking-wide text-[#ff2e93]">{p.role}</p>
                <p className="mt-2 text-sm text-black/70">{p.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center md:px-8">
          <h2 className="font-display text-5xl uppercase leading-none md:text-7xl">
            Now go make some <span className="text-[#ff2e93]">noise</span>.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/shop" className="rounded-full border-2 border-[#c6ff3d] bg-[#ff2e93] px-7 py-3 font-display text-lg uppercase shadow-brutal-hot">
              Shop the drop
            </Link>
            <Link href="/contact" className="rounded-full border-2 border-[#c6ff3d] bg-transparent px-7 py-3 font-display text-lg uppercase text-[#c6ff3d]">
              Say hi
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
