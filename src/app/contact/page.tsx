import ContactForm from "@/components/ContactForm";

export const metadata = {
  title: "Contact — Dhamaal",
  description: "Slide into our inbox. Say hi, complain, propose marriage.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b-2 border-black bg-[#ff2e93] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#c6ff3d]">Get In Touch</p>
          <h1 className="mt-2 font-display text-5xl uppercase leading-[0.9] md:text-8xl">
            Slide into<br /> our inbox.
          </h1>
          <p className="mt-4 max-w-lg text-white/90">
            Complaints, love letters, collab pitches, wedding invites — we read everything. Usually reply within 24 hours.
          </p>
        </div>
      </section>

      <section className="bg-[#fff8ec]">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-5 md:px-8">
          {/* Info column */}
          <div className="space-y-4 md:col-span-2">
            {[
              { emoji: "📩", title: "Email us", value: "hello@dhamaal.pk", color: "#ffd23f" },
              { emoji: "📸", title: "DM on IG", value: "@dhamaal.pk", color: "#c6ff3d" },
              { emoji: "☎️", title: "WhatsApp", value: "+92 300 1234567", color: "#00e0ff" },
              { emoji: "📍", title: "The HQ", value: "Studio 4, Zamzama, Karachi", color: "#7b2cff" },
            ].map((c) => (
              <div
                key={c.title}
                className="flex items-center gap-4 rounded-2xl border-2 border-black p-5 shadow-brutal"
                style={{ background: c.color }}
              >
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl border-2 border-black bg-white text-3xl">
                  {c.emoji}
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-black/70">{c.title}</p>
                  <p className={`font-display text-xl uppercase ${c.color === "#7b2cff" ? "text-white" : "text-black"}`}>{c.value}</p>
                </div>
              </div>
            ))}

            <div className="rounded-2xl border-2 border-black bg-black p-5 text-white shadow-brutal">
              <p className="font-display text-lg uppercase text-[#c6ff3d]">Store hours</p>
              <p className="mt-1 text-sm text-white/80">Mon–Sat · 12pm – 10pm PKT</p>
              <p className="text-sm text-white/80">Closed Sundays (we sleep too)</p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg md:p-8">
              <h2 className="font-display text-3xl uppercase">Send a message</h2>
              <p className="mt-1 text-sm text-black/60">We don&apos;t spam. We can barely reply on time.</p>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="border-t-2 border-black bg-[#c6ff3d]">
        <div className="mx-auto max-w-4xl px-4 py-14 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#7b2cff]">Quick Answers</p>
          <h2 className="font-display text-4xl uppercase md:text-6xl">FAQs, sped up.</h2>
          <div className="mt-8 space-y-4">
            {[
              { q: "How long does shipping take?", a: "Karachi: 24 hours. Rest of Pakistan: 2–4 days. International: 7–14 days depending on where the cool people live." },
              { q: "Do you offer COD?", a: "Yes! Cash on Delivery across Pakistan. You pay the courier when the box hits your door." },
              { q: "What if it doesn't fit?", a: "Easy returns within 7 days. Item must be unworn, unwashed, and free of biryani stains." },
              { q: "Can I collab / send you my art?", a: "Absolutely. Email hello@dhamaal.pk with samples and vibes. If we like it, we'll drop a limited run together." },
            ].map((f) => (
              <details key={f.q} className="group rounded-2xl border-2 border-black bg-white p-5 shadow-brutal">
                <summary className="flex cursor-pointer items-center justify-between font-display text-lg uppercase">
                  {f.q}
                  <span className="text-2xl transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-black/70">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
