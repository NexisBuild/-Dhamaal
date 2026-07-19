"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function ThankYouContent() {
  const params = useSearchParams();
  const orderId = params.get("order") ?? "DHM-00000";

  return (
    <>
      <section className="border-b-2 border-black bg-[#c6ff3d]">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center md:px-8">
          <div className="mx-auto mb-6 grid h-28 w-28 place-items-center rounded-full border-4 border-black bg-[#ff2e93] text-6xl shadow-brutal-lg">
            🎉
          </div>
          <h1 className="font-display text-5xl uppercase leading-none md:text-8xl">
            Order <span className="inline-block -rotate-2 bg-black px-3 text-[#c6ff3d]">confirmed!</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lg text-black/80">
            Your order has been placed. We&apos;re packing it with love (and probably listening to Sidhu Moose Wala).
          </p>
        </div>
      </section>

      <section className="bg-[#fff8ec]">
        <div className="mx-auto max-w-3xl px-4 py-14 md:px-8">
          <div className="rounded-3xl border-2 border-black bg-white p-8 shadow-brutal-lg">
            <div className="space-y-6">
              <div className="rounded-2xl border-2 border-black bg-[#ffd23f] p-6 text-center">
                <p className="font-display text-sm uppercase tracking-widest">Order Number</p>
                <p className="mt-2 font-display text-4xl uppercase">{orderId}</p>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border-2 border-black bg-[#fff8ec] p-5">
                  <p className="font-display text-sm uppercase text-[#ff2e93]">What happens next?</p>
                  <ul className="mt-3 space-y-3 text-sm">
                    <li className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-black bg-[#c6ff3d] text-xs font-bold">1</span>
                      <span>We confirm your order via email & WhatsApp within 2 hours.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-black bg-[#ffd23f] text-xs font-bold">2</span>
                      <span>Your order is packed and shipped within 24 hours from Karachi.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-black bg-[#00e0ff] text-xs font-bold">3</span>
                      <span>You get a tracking number. Doorbell rings. Happiness follows.</span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-2xl border-2 border-black bg-[#7b2cff] p-5 text-white">
                  <p className="font-display text-sm uppercase text-[#c6ff3d]">Quick facts</p>
                  <ul className="mt-3 space-y-2 text-sm">
                    <li>🚚 Karachi: 24h delivery</li>
                    <li>📦 Rest of PK: 2–4 business days</li>
                    <li>🌍 International: 7–14 days</li>
                    <li>💵 COD orders: pay on delivery</li>
                    <li>↩️ Returns within 7 days, no questions</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl border-2 border-black bg-[#ff2e93] p-6 text-center text-white">
                <p className="font-display text-2xl uppercase">Show off your fit! 📸</p>
                <p className="mt-1 text-white/80">Tag @dhamaal.pk on Instagram for a chance to be featured.</p>
                <p className="mt-2 font-display text-lg">#DHAMAALGANG</p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/shop"
              className="rounded-full border-2 border-black bg-[#c6ff3d] px-6 py-3 font-display text-lg uppercase shadow-brutal"
            >
              Keep shopping →
            </Link>
            <Link
              href="/"
              className="rounded-full border-2 border-black bg-white px-6 py-3 font-display text-lg uppercase"
            >
              Go home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default function ThankYouPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="font-display text-3xl uppercase">Loading...</p>
      </div>
    }>
      <ThankYouContent />
    </Suspense>
  );
}
