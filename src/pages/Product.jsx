import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router";
import Plus from "icon:plus";
import Check from "icon:check";
import Share from "icon:share-2";
import Minus from "icon:minus";
import SaveButton from "../components/SaveButton";
import SizingGuide from "../components/SizingGuide";
import useTitle from "../lib/useTitle";
import { useRecentlyViewed } from "../lib/recent";
import Reveal from "../lib/Reveal";
import ProductCard from "../components/ProductCard";
import { useCart } from "../lib/cart";
import NotFound from "./NotFound";
import { productBySlug, PRODUCTS, METALS, MTO_LINE, FTC_NOTE, DIAMOND_SWATCHES, PROMISE, CRAFT_NOTE, KARATS, DEFAULT_KARAT, karatById, karatPrice, shipWindow, money } from "../data/shop";

function Accordion({ title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = title.replace(/\W+/g, "-").toLowerCase();
  return (
    <div className="border-b border-stone">
      <h3>
        <button
          type="button" aria-expanded={open} aria-controls={`${id}-panel`} id={`${id}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
        >
          <span className="eyebrow">{title}</span>
          <Plus className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-45" : ""}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-panel`} role="region" aria-labelledby={`${id}-btn`} hidden={!open} className="pb-6 text-base leading-relaxed text-ash">
        {children}
      </div>
    </div>
  );
}

export default function Product() {
  const { slug } = useParams();
  const product = productBySlug(slug);
  if (!product) return <NotFound />;
  return <ProductView key={product.slug} product={product} />;
}

function ProductView({ product }) {
  const [params] = useSearchParams();
  const { add } = useCart();
  const [sel, setSel] = useState(() => Object.fromEntries(product.selects.map((x) => [x.id, x.id === "metal" ? Math.max(0, METALS.findIndex((m) => m.id === params.get("metal"))) : 0])));
  const [added, setAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const [karat, setKarat] = useState(() => (KARATS.some((k) => k.id === params.get("karat")) ? params.get("karat") : DEFAULT_KARAT));
  const price = karatPrice(product.price, karat);
  const pure = karat === "24k"; // 24k gold only comes in yellow
  const chooseKarat = (id) => { setKarat(id); if (id === "24k") setSel((v) => ({ ...v, metal: 0 })); };
  const [gift, setGift] = useState("");
  const [copied, setCopied] = useState(false);
  const recent = useRecentlyViewed(product.slug);
  useTitle(product.shortName || product.name, product.tagline + " Made to order in solid gold.");

  // Structured data so search engines can show price and availability.
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.text = JSON.stringify({
      "@context": "https://schema.org", "@type": "Product",
      name: product.name, description: product.description,
      image: new URL(product.image, window.location.origin).href,
      brand: { "@type": "Brand", name: "Minah’s Gold House" },
      offers: { "@type": "Offer", priceCurrency: "USD", price: product.price, availability: "https://schema.org/PreOrder", url: window.location.href },
    });
    document.head.appendChild(el);
    return () => el.remove();
  }, [product]);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug && p.tier === product.tier).concat(PRODUCTS.filter((p) => p.slug !== product.slug && p.tier !== product.tier)).slice(0, 3);

  function submit() {
    const pick = (id) => {
      const x = product.selects.find((y) => y.id === id);
      return x ? x.options[sel[id]] : "";
    };
    add({
      slug: product.slug, name: product.shortName || product.name, image: product.image, price, karat,
      metal: `${karat} ${pick("metal")}`,
      stone: [(product.selects.find((x) => x.id === "stone")?.prefix || "") + pick("stone").replace(/ \(.*\)$/, ""),
        ...product.selects.filter((x) => !["metal", "stone", "length"].includes(x.id)).map((x) => `${x.label}: ${x.options[sel[x.id]]}`)].join(" · "),
      length: pick("length"), qty, gift: gift.trim().slice(0, 240),
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: product.name, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 2500); }
    } catch { /* cancelled */ }
  }

  return (
    <>
      <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-8 md:px-10">
        <ol className="eyebrow flex gap-3 !text-[0.66rem] text-ash">
          <li><Link to="/shop" className="link-line">Shop</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-obsidian">{product.name}</li>
        </ol>
      </nav>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-10 md:px-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="aspect-square overflow-hidden bg-stone">
            <img src={product.image} alt={`${product.shortName || product.name} in ${product.selects[0].options[sel.metal]}`} className="h-full w-full object-cover" />
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-4 text-center">
            {product.facts.map(([a, b]) => (
              <li key={a} className="border border-stone px-2 py-4">
                <p className="eyebrow !text-[0.58rem] !tracking-[0.18em] text-ash">{a}</p>
                <p className="mt-1 text-sm">{b}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow text-bronze">{product.tier}</p>
          <h1 className={`mt-3 font-display leading-tight text-3xl md:text-5xl`}>{product.name}</h1>
          <p className="mt-3 font-display text-lg italic text-ash">{product.tagline}</p>
          <p className="mt-6 text-2xl">{money(price)}<span className="block pt-1 text-sm text-ash">{karat} gold · Made to Order — Ships in 3–4 Weeks</span></p>
          <p className="mt-6 text-lg leading-relaxed text-ash">{product.description}</p>

          <div className="mt-10 space-y-7">
            <fieldset>
              <legend className="field-label">Gold karat: <span className="normal-case tracking-normal text-ash">{karat}{karat === DEFAULT_KARAT ? " (base price)" : ""}</span></legend>
              <div className="grid grid-cols-4 gap-2">
                {KARATS.map((k) => (
                  <label key={k.id} className="cursor-pointer">
                    <input type="radio" name="karat" className="peer sr-only" checked={karat === k.id} onChange={() => chooseKarat(k.id)} />
                    <span className="flex min-h-12 flex-col items-center justify-center border border-[#8d8a84] px-1 py-1 text-center transition peer-checked:border-obsidian peer-checked:bg-obsidian peer-checked:text-alabaster peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-obsidian">
                      <span className="font-display text-lg leading-none">{k.label}</span>
                      <span className="mt-1 text-[0.65rem] leading-none opacity-80">{k.id === DEFAULT_KARAT ? money(product.price) : `+${money(karatPrice(product.price, k.id) - product.price)}`}</span>
                    </span>
                  </label>
                ))}
              </div>
              <p className="mt-2 text-sm text-ash">{karatById(karat).note}</p>
            </fieldset>
            {product.selects.map((x) => {
              const swatchOf = (o) =>
                x.id === "metal" ? METALS.find((m) => m.label === o)?.color
                : x.id === "stone" ? DIAMOND_SWATCHES[o] : null;
              const useSwatches = x.options.every(swatchOf);
              return (
                <div key={x.id}>
                  {useSwatches ? (
                    <fieldset>
                      <legend className="field-label">{x.label}: <span className="normal-case tracking-normal text-ash">{x.options[sel[x.id]]}</span></legend>
                      <div className="flex flex-wrap gap-3">
                        {x.options.map((o, i) => (
                          <label key={o} className={`cursor-pointer ${x.id === "metal" && pure && i !== 0 ? "opacity-30" : ""}`} title={o}>
                            <input type="radio" name={`sel-${x.id}`} className="peer sr-only" checked={sel[x.id] === i} disabled={x.id === "metal" && pure && i !== 0} onChange={() => setSel((v) => ({ ...v, [x.id]: i }))} />
                            <span className="sr-only">{o}</span>
                            <span aria-hidden="true" className="block h-11 w-11 rounded-full border border-obsidian/30 ring-offset-2 ring-offset-alabaster transition peer-checked:ring-2 peer-checked:ring-obsidian peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-obsidian" style={{ background: swatchOf(o) }} />
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ) : (
                    <>
                      <label htmlFor={`sel-${x.id}`} className="field-label">{x.label}</label>
                      <select id={`sel-${x.id}`} value={sel[x.id]} onChange={(e) => setSel((o) => ({ ...o, [x.id]: Number(e.target.value) }))} className="field">
                        {x.options.map((o, i) => <option key={o} value={i}>{o}</option>)}
                      </select>
                    </>
                  )}
                  {x.id === "metal" && pure && <p className="mt-2 text-sm text-ash">24k gold is only made in yellow.</p>}
                  {x.hints?.[sel[x.id]] && <p className="mt-2 text-sm text-ash">{x.hints[sel[x.id]]}</p>}
                  {x.id === "metal" && <SizingGuide />}
                </div>
              );
            })}

            <div>
              <label htmlFor="gift" className="field-label">Gift message <span className="normal-case tracking-normal text-ash">(optional)</span></label>
              <textarea id="gift" rows={2} maxLength={240} value={gift} onChange={(e) => setGift(e.target.value)} placeholder="We’ll include a handwritten card with your piece." className="field" />
              <p className="mt-1 text-right text-xs text-ash">{gift.length}/240</p>
            </div>
          </div>

          <div className="mt-10 flex gap-3 border border-gold bg-gold/10 p-4 text-sm leading-relaxed">
            <span aria-hidden="true" className="mt-0.5 font-display text-xl text-bronze">◆</span>
            <p>{MTO_LINE}</p>
          </div>

          <div className="mt-4 flex gap-3">
            <div className="flex items-center border border-[#8d8a84]" role="group" aria-label="Quantity">
              <button type="button" className="flex h-12 w-11 items-center justify-center" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}><Minus className="h-3.5 w-3.5" aria-hidden="true" /></button>
              <span className="w-8 text-center" aria-live="polite">{qty}</span>
              <button type="button" className="flex h-12 w-11 items-center justify-center" aria-label="Increase quantity" onClick={() => setQty((q) => Math.min(10, q + 1))}><Plus className="h-3.5 w-3.5" aria-hidden="true" /></button>
            </div>
            <button id="add-to-bag" type="button" onClick={submit} className="btn btn-dark flex-1">
              {added ? <><Check className="h-4 w-4" aria-hidden="true" /> Added to your bag</> : `Add to Bag · ${money(price * qty)}`}
            </button>
          </div>
          <ul aria-label="Our promise" className="eyebrow mt-4 grid gap-2 border-y border-stone py-4 text-center !text-[0.66rem] !tracking-[0.16em] sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-stone">
            {PROMISE.map((t) => <li key={t} className="px-3">{t}</li>)}
          </ul>
          <div className="mt-3 flex gap-3">
            <SaveButton slug={product.slug} name={product.shortName || product.name} withLabel className="flex-1" />
            <button type="button" onClick={share} className="flex min-h-12 flex-1 items-center justify-center gap-2 border border-obsidian/40 px-5 transition-colors hover:border-obsidian">
              <Share className="h-4 w-4" aria-hidden="true" /><span className="eyebrow !text-[0.68rem]">{copied ? "Link copied" : "Share"}</span>
            </button>
          </div>
          <p className="mt-5 text-center text-sm">Order today, ships <strong className="font-medium">{shipWindow()}</strong></p>
          <p role="status" className="sr-only">{added ? `${product.name} added to your bag` : ""}</p>
          <p className="mt-4 text-center text-xs leading-relaxed text-ash">{FTC_NOTE}</p>
          <p className="mt-4 text-center text-sm text-ash">Complimentary insured delivery · Secure checkout</p>

          <div className="mt-12 border-t border-stone">
            <Accordion title="Specifications" defaultOpen>
              <ul className="list-disc space-y-2 pl-5">
                {product.specs.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </Accordion>
            <Accordion title="A note on how we build">
              {CRAFT_NOTE.map((t) => <p key={t} className="mb-3 last:mb-0">{t}</p>)}
              <p className="mt-3"><Link to="/our-craft" className="link-line">Read our craft story</Link></p>
            </Accordion>
            <Accordion title="Find your length">
              <p>Measure your wrist with a soft tape (or a strip of paper, then a ruler) just above the wrist bone and add about 0.5&quot; for a comfortable fit.</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                <li>Wrist under 6&quot;: choose 6.5&quot; and use the extender at its first link.</li>
                <li>Wrist 6&quot;–6.5&quot;: choose the standard 6.5&quot; + 1&quot; extender.</li>
                <li>Wrist 6.5&quot;–7&quot;: choose 7.0&quot; + 1&quot; extender.</li>
              </ul>
              <p className="mt-3">Not sure? Choose the standard length: the 1&quot; extender gives you room to adjust. <Link to="/care" className="link-line">Full care &amp; sizing guide</Link>.</p>
            </Accordion>
            <Accordion title="Shipping & Insured Delivery">
              <p>Every order ships fully insured, with signature on delivery and complimentary tracking. Made to order in Philadelphia, your piece is ready to dispatch in {product.lead}. You will receive an email with your tracking link the day it leaves our workshop.</p>
            </Accordion>
            <Accordion title="Lab-Grown Diamond Disclosure">
              <p>{FTC_NOTE} This disclosure is provided in line with the U.S. Federal Trade Commission’s Jewelry Guides.</p>
            </Accordion>
          </div>
        </div>
      </div>

      {recent.length > 0 && (
        <section className="border-t border-stone">
          <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
            <h2 className="font-display text-3xl md:text-4xl">Recently viewed</h2>
            <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {recent.map(productBySlug).filter(Boolean).slice(0, 4).map((p) => <ProductCard key={p.slug} product={p} aspect="aspect-square" />)}
            </div>
          </div>
        </section>
      )}

      <div className="sticky bottom-0 z-30 border-t border-stone bg-alabaster/95 p-3 backdrop-blur lg:hidden">
        <button type="button" onClick={submit} className="btn btn-dark w-full">
          {added ? "Added to your bag" : `Add to Bag · ${money(price * qty)}`}
        </button>
      </div>

      <section className="border-t border-stone bg-alabaster">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10">
          <h2 className="font-display text-3xl md:text-4xl">You may also love</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {related.map((p) => (
              <Reveal key={p.slug}><ProductCard product={p} /></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
