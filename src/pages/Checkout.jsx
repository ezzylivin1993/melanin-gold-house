import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../lib/cart";
import { postJson } from "../lib/api";
import { money, LEAD_TIME, shipWindow, promoDiscount, promoLabel } from "../data/shop";
import useTitle from "../lib/useTitle";

const validate = (v) => {
  const err = {};
  if (!v.name.trim()) err.name = "Please enter your full name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) err.email = "Please enter a valid email address.";
  if (v.phone.trim() && v.phone.replace(/\D/g, "").length < 7) err.phone = "That phone number looks too short.";
  if (!v.line1.trim()) err.line1 = "Please enter your address.";
  if (!v.city.trim()) err.city = "Please enter your town or city.";
  if (!v.postcode.trim()) err.postcode = "Please enter your ZIP / postal code.";
  else if (v.country === "United States" && !/^\d{5}(-\d{4})?$/.test(v.postcode.trim())) err.postcode = "Please enter a 5-digit US ZIP code.";
  return err;
};

export default function Checkout() {
  const { items, subtotal, clear, setOpen } = useCart();
  const nav = useNavigate();
  useTitle("Checkout");
  const [v, setV] = useState({ name: "", email: "", phone: "", line1: "", line2: "", city: "", postcode: "", country: "United States", note: "" });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState("");
  const [promo, setPromo] = useState(null);
  const [code, setCode] = useState("");
  const [promoMsg, setPromoMsg] = useState("");
  const discount = promoDiscount(subtotal, promo);
  const total = subtotal - discount;
  async function applyPromo() {
    if (!code.trim()) return;
    setPromoMsg("");
    try { setPromo(await postJson("/api/promo", { code })); setCode(""); }
    catch { setPromo(null); setPromoMsg("That code isn’t valid."); }
  }
  const set = (k) => (e) => {
    const next = { ...v, [k]: e.target.value };
    setV(next);
    if (errors[k]) setErrors((o) => { const n = validate(next); return { ...o, [k]: n[k] }; });
  };
  const blur = (k) => () => { const n = validate(v); setErrors((o) => ({ ...o, [k]: n[k] })); };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-lg text-ash">Choose a piece and it will wait for you here.</p>
        <Link to="/shop" className="btn btn-dark mt-10">Explore the Collection</Link>
      </section>
    );
  }

  async function submit(e) {
    e.preventDefault();
    const err = validate(v);
    setErrors(err);
    if (Object.keys(err).length) {
      document.getElementById(Object.keys(err)[0])?.focus();
      return;
    }
    setBusy(true); setFail("");
    try {
      const res = await postJson("/api/orders", {
        name: v.name, email: v.email, phone: v.phone,
        note: [v.note.trim(), ...items.filter((i) => i.gift).map((i) => `Gift note for ${i.name}: ${i.gift}`)].filter(Boolean).join("\n"),
        address: { line1: v.line1, line2: v.line2, city: v.city, postcode: v.postcode, country: v.country },
        promo: promo?.code || "",
        items: items.map((i) => ({ slug: i.slug, karat: i.karat, metal: i.metal, stone: i.stone, length: i.length, qty: i.qty })),
        trackBase: window.location.origin + import.meta.env.BASE_URL.replace(/\/$/, "") + "/track",
      });
      const summary = { number: res.order_number, total: res.subtotal, email: v.email, name: v.name };
      clear();
      nav("/order-confirmed", { state: summary });
    } catch (e2) {
      setBusy(false);
      setFail(e2?.response?.error || e2?.data?.error || "We couldn’t place your order just now. Please try again.");
    }
  }

  const f = (id, label, props = {}) => (
    <div className={props.wide ? "sm:col-span-2" : ""}>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} value={v[id]} onChange={set(id)} onBlur={blur(id)} className="field" aria-invalid={errors[id] ? "true" : undefined} aria-describedby={errors[id] ? `${id}-e` : undefined} {...props.input} />
      {errors[id] && <p id={`${id}-e`} className="error-text">{errors[id]}</p>}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
      <ol aria-label="Progress" className="eyebrow mb-8 flex flex-wrap gap-x-3 gap-y-1 !text-[0.66rem] text-ash">
        <li><button type="button" className="link-line" onClick={() => setOpen(true)}>Bag</button></li><li aria-hidden="true">/</li>
        <li aria-current="step" className="text-obsidian">Details</li><li aria-hidden="true">/</li>
        <li>Payment link by email</li>
      </ol>
      <h1 className="font-display text-4xl md:text-6xl">Checkout</h1>
      <div className="mt-12 grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <form onSubmit={submit} noValidate className="space-y-12">
          <fieldset>
            <legend className="font-display text-2xl">Contact</legend>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {f("name", "Full name", { input: { autoComplete: "name" } })}
              {f("email", "Email", { input: { type: "email", autoComplete: "email" } })}
              {f("phone", "Phone (optional)", { input: { type: "tel", autoComplete: "tel" } })}
            </div>
          </fieldset>
          <fieldset>
            <legend className="font-display text-2xl">Delivery address</legend>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {f("line1", "Address", { wide: true, input: { autoComplete: "address-line1" } })}
              {f("line2", "Apartment, suite (optional)", { wide: true, input: { autoComplete: "address-line2" } })}
              {f("city", "Town / city", { input: { autoComplete: "address-level2" } })}
              {f("postcode", "ZIP / postal code", { input: { autoComplete: "postal-code" } })}
              <div className="sm:col-span-2">
                <label htmlFor="country" className="field-label">Country</label>
                <select id="country" value={v.country} onChange={set("country")} className="field" autoComplete="country-name">
                  {["United States", "Canada", "United Kingdom", "Other"].map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="note" className="field-label">Note for the studio (optional)</label>
                <textarea id="note" rows={3} value={v.note} onChange={set("note")} className="field" />
              </div>
            </div>
          </fieldset>
          <section aria-labelledby="pay-h" className="border border-stone bg-stone/40 p-6">
            <h2 id="pay-h" className="font-display text-2xl">Payment</h2>
            <p className="mt-3 leading-relaxed text-ash">
              Because every piece is made for you, we confirm your order first. Once you place it, we email you a secure payment link to pay by card or digital wallet. You are never charged until you receive and use that link.
            </p>
          </section>
          {fail && <p role="alert" className="error-text">{fail}</p>}
          <button type="submit" disabled={busy} className="btn btn-dark w-full sm:w-auto">{busy ? "Placing your order…" : `Place Order · ${money(total)}`}</button>
        </form>

        <aside aria-labelledby="sum-h" className="h-fit border border-stone p-6 lg:sticky lg:top-28 md:p-8">
          <h2 id="sum-h" className="font-display text-2xl">Your order</h2>
          <ul className="mt-6 divide-y divide-stone">
            {items.map((i) => (
              <li key={i.key} className="flex gap-4 py-4">
                <img src={i.image} alt="" className="h-20 w-20 shrink-0 bg-stone object-cover" />
                <div className="flex-1">
                  <p className="font-display text-lg leading-snug">{i.name}</p>
                  <p className="text-sm text-ash">{i.metal}{i.stone ? ` · ${i.stone}` : ""}{i.length ? ` · ${i.length}` : ""} · Qty {i.qty}</p>
                </div>
                <p>{money(i.price * i.qty)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-4 border-t border-stone pt-4">
            <label htmlFor="promo" className="field-label">Promo code</label>
            <div className="flex gap-2">
              <input id="promo" value={code} onChange={(e) => setCode(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); applyPromo(); } }} className="field" autoComplete="off" />
              <button type="button" onClick={applyPromo} className="btn btn-line !px-5">Apply</button>
            </div>
            {promoMsg && <p role="alert" className="error-text">{promoMsg}</p>}
            {promo && <p role="status" className="mt-2 text-sm text-ash">Applied: {promo.code}. <button type="button" className="link-line" onClick={() => setPromo(null)}>Remove</button></p>}
          </div>
          <dl className="mt-4 space-y-2 border-t border-stone pt-4">
            {discount > 0 && <div className="flex justify-between"><dt>Promo {promo.code} ({promoLabel(promo)})</dt><dd>−{money(discount)}</dd></div>}
            <div className="flex justify-between"><dt>Insured delivery</dt><dd>Complimentary</dd></div>
            <div className="flex justify-between font-display text-2xl"><dt>Total</dt><dd>{money(total)}</dd></div>
          </dl>
          <p className="mt-5 flex gap-3 border border-gold bg-gold/10 p-4 text-sm leading-relaxed"><span aria-hidden="true">◆</span><span><strong className="font-medium">Made to order.</strong> Your piece is made for you and ships in approximately {LEAD_TIME} (order today, ships {shipWindow()}).</span></p>
        </aside>
      </div>
    </div>
  );
}
