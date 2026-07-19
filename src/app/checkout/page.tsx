"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { useRouter } from "next/navigation";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
  paymentMethod: string;
};

const PROVINCES = [
  "Sindh", "Punjab", "Khyber Pakhtunkhwa", "Balochistan",
  "Islamabad Capital Territory", "Gilgit-Baltistan", "Azad Jammu & Kashmir",
];

function generateOrderId(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "DHM-";
  for (let i = 0; i < 6; i++) id += chars.charAt(Math.floor(Math.random() * chars.length));
  return id;
}

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState<FormState>({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", province: "Sindh", postalCode: "", paymentMethod: "cod",
  });

  const shipping = subtotal >= 5000 ? 0 : 250;
  const total = subtotal + shipping;

  const set = (key: keyof FormState, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setSubmitting(true);
    setError(null);

    // Validate
    if (!form.firstName.trim() || !form.lastName.trim()) { setError("Name is required."); setSubmitting(false); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { setError("Valid email is required."); setSubmitting(false); return; }
    if (!form.phone.trim()) { setError("Phone number is required."); setSubmitting(false); return; }
    if (!form.address.trim() || !form.city.trim()) { setError("Address and city are required."); setSubmitting(false); return; }

    // Simulate a small delay
    await new Promise((r) => setTimeout(r, 800));

    const orderId = generateOrderId();

    // Store order in localStorage
    const order = {
      orderId,
      ...form,
      items,
      subtotal,
      shipping,
      total,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    };

    try {
      const stored = JSON.parse(localStorage.getItem("dhamaal_orders_v1") ?? "[]") as Array<Record<string, unknown>>;
      stored.push(order);
      localStorage.setItem("dhamaal_orders_v1", JSON.stringify(stored));
    } catch { /* ignore */ }

    clear();
    router.push(`/thank-you?order=${orderId}`);
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="text-7xl">🛒</div>
        <h1 className="font-display text-4xl uppercase">Your bag is empty!</h1>
        <p className="text-black/60">Add some fire before checking out.</p>
        <Link href="/shop" className="mt-2 rounded-full border-2 border-black bg-[#c6ff3d] px-6 py-3 font-display text-lg uppercase shadow-brutal">Shop now →</Link>
      </div>
    );
  }

  return (
    <>
      <section className="border-b-2 border-black bg-[#ffd23f]">
        <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
          <p className="font-display text-sm uppercase tracking-widest text-[#7b2cff]">Almost there</p>
          <h1 className="mt-2 font-display text-5xl uppercase leading-none md:text-7xl">Checkout</h1>
        </div>
      </section>

      <form onSubmit={handleSubmit}>
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 md:grid-cols-5 md:px-8">
          <div className="space-y-8 md:col-span-3">
            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg">
              <h2 className="font-display text-2xl uppercase">Contact Info</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider">First name *</span>
                  <input required value={form.firstName} onChange={(e) => set("firstName", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Last name *</span>
                  <input required value={form.lastName} onChange={(e) => set("lastName", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Email *</span>
                  <input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Phone *</span>
                  <input required type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+92 3XX XXXXXXX" className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                </label>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg">
              <h2 className="font-display text-2xl uppercase">Shipping Address</h2>
              <div className="mt-4 grid gap-4">
                <label className="block">
                  <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Street address *</span>
                  <input required value={form.address} onChange={(e) => set("address", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                </label>
                <div className="grid gap-4 md:grid-cols-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider">City *</span>
                    <input required value={form.city} onChange={(e) => set("city", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Province *</span>
                    <select required value={form.province} onChange={(e) => set("province", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]">
                      {PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider">Postal code</span>
                    <input value={form.postalCode} onChange={(e) => set("postalCode", e.target.value)} className="w-full rounded-xl border-2 border-black bg-[#fff8ec] px-4 py-3 outline-none focus:border-[#ff2e93]" />
                  </label>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg">
              <h2 className="font-display text-2xl uppercase">Payment Method</h2>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  { key: "cod", label: "💵 Cash on Delivery", desc: "Pay when you receive. No drama." },
                  { key: "bank", label: "🏦 Bank Transfer", desc: "JazzCash / Easypaisa / IBFT" },
                ].map((m) => (
                  <button key={m.key} type="button" onClick={() => set("paymentMethod", m.key)} className={`rounded-2xl border-2 p-4 text-left transition ${form.paymentMethod === m.key ? "border-black bg-[#c6ff3d] shadow-brutal" : "border-black/30 hover:border-black"}`}>
                    <p className="font-bold">{m.label}</p>
                    <p className="mt-1 text-xs text-black/60">{m.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="rounded-2xl border-2 border-black bg-[#ffd23f] p-4 font-bold uppercase">⚠️ {error}</div>
            )}
          </div>

          <div className="md:col-span-2">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-3xl border-2 border-black bg-white p-6 shadow-brutal-lg">
                <h2 className="font-display text-2xl uppercase">Your Order</h2>
                <ul className="mt-4 space-y-3">
                  {items.map((it, i) => (
                    <li key={`${it.slug}-${it.size}-${it.color}-${i}`} className="flex gap-3">
                      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 border-black bg-[#ffd23f]">
                        <Image src={it.imageUrl} alt={it.name} fill className="object-cover" />
                        <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[#ff2e93] px-1 text-xs font-bold text-white">{it.qty}</span>
                      </div>
                      <div className="flex flex-1 justify-between">
                        <div>
                          <p className="text-sm font-bold leading-tight">{it.name}</p>
                          <p className="text-xs text-black/60">Size {it.size}</p>
                        </div>
                        <p className="text-sm font-bold">Rs. {(it.price * it.qty).toLocaleString("en-PK")}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 space-y-2 border-t-2 border-black/10 pt-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-black/60">Subtotal</span>
                    <span className="font-bold">Rs. {subtotal.toLocaleString("en-PK")}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-black/60">Shipping</span>
                    <span className="font-bold">{shipping === 0 ? <span className="text-green-600">FREE ✨</span> : `Rs. ${shipping.toLocaleString("en-PK")}`}</span>
                  </div>
                  {shipping > 0 && <p className="text-xs text-black/50">Free shipping on orders over Rs. 5,000!</p>}
                </div>
                <div className="mt-4 flex items-center justify-between border-t-2 border-black pt-4">
                  <span className="font-display text-xl uppercase">Total</span>
                  <span className="font-display text-3xl">Rs. {total.toLocaleString("en-PK")}</span>
                </div>
              </div>

              <button type="submit" disabled={submitting} className="w-full rounded-full border-2 border-black bg-[#ff2e93] px-6 py-4 font-display text-xl uppercase text-white shadow-brutal transition active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60">
                {submitting ? "Placing order..." : `Place order → Rs. ${total.toLocaleString("en-PK")}`}
              </button>

              <Link href="/shop" className="block text-center text-sm font-bold uppercase text-black/60 hover:text-black">← Continue shopping</Link>
            </div>
          </div>
        </div>
      </form>
    </>
  );
}
