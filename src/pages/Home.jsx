import { Link } from "react-router";
import Arrow from "icon:arrow-right";
import Reveal from "../lib/Reveal";
import ProductCard from "../components/ProductCard";
import Newsletter from "../components/Newsletter";
import useTitle from "../lib/useTitle";
import { PRODUCTS, METALS, TIERS, PRICE_BANDS, money } from "../data/shop";

const DIAMOND_SWATCHES = [["Emerald Green", "#1F8A5B"], ["Pastel Pink", "#F2B8CB"], ["Canary Yellow", "#F3D44A"], ["Sky Blue", "#8CC8EE"], ["Champagne", "#E3C9A0"], ["Colorless White", "#F4F6F8"]];

const trust = [
  ["Solid gold, 14k to 24k", "Never plated, never filled"],
  ["Lab-grown diamonds", "Real diamonds, ethically grown"],
  ["Made in Philadelphia", "Cast, set and finished to order"],
  ["Insured delivery", "Complimentary, signature required"],
];

const FAQ = [
  ["Are the diamonds real?", "Yes. Every stone is a laboratory-grown diamond with the same chemical, physical and optical properties as a mined diamond. We disclose this on every product page, in line with the FTC Jewelry Guides."],
  ["How long does a piece take to make?", "Each piece is made to order in Philadelphia and ships in approximately 3–4 weeks. You’ll see an estimated ship window on every product page and in your bag."],
  ["Is the gold solid or plated?", "Solid gold in 14k, 18k, 22k or 24k, in yellow, white or rose. Never plated, never filled, so it is safe for everyday wear, showers included."],
  ["How do I find my bracelet length?", "Measure your wrist and add about half an inch. Each product page has a length guide, and every bracelet includes a 1-inch extender for adjustment."],
  ["How does payment work?", "You place your order first, then we email a secure payment link. You are never charged until you receive and use that link."],
  ["Can I track my order?", "Yes. Use the Track Order page with your order number and email to see each stage, from workshop to insured delivery."],
];

export default function Home() {
  useTitle("", "Made-to-order fine jewelry in solid gold with lab-grown diamonds in the colors you choose. Designed in Philadelphia, PA.");
  return (
    <>
      {/* Hero */}
      <section className="on-dark relative isolate flex min-h-[88svh] items-end overflow-hidden bg-obsidian text-alabaster md:items-center">
        <img
          src="/static/gen_hero-lion-medallion-23427e.jpg"
          alt="A sculpted yellow gold lion medallion set with lab-grown diamonds on black velvet"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/75 to-obsidian/10 md:bg-gradient-to-r md:from-obsidian md:via-obsidian/80 md:to-transparent" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-10 md:py-32">
          <p className="eyebrow rise rise-1 text-gold">Fine jewelry · Philadelphia, PA</p>
          <h1 className="rise rise-2 mt-6 max-w-3xl font-display text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[6.5rem]">
            Gold that<br /><em className="text-gold">glows with you.</em>
          </h1>
          <p className="rise rise-3 mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl">
            Made-to-order fine jewelry in solid gold, set with laboratory-grown diamonds in the colors you choose. Designed and finished in Philadelphia.</p>
          <div className="rise rise-4 mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/shop" className="btn btn-gold">Shop the Collection</Link>
            <Link to="/our-craft" className="btn btn-line text-alabaster">Our Story</Link>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="Our promises" className="border-b border-stone bg-alabaster">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-stone lg:grid-cols-4">
          {trust.map(([t, s]) => (
            <li key={t} className="bg-alabaster px-5 py-8 text-center md:px-8">
              <p className="eyebrow !tracking-[0.2em]">{t}</p>
              <p className="mt-2 text-sm text-ash">{s}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Starter collection */}
      <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-bronze">The Signature Pieces</p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-6xl">Everyday gold, <em>made personal.</em></h2>
          </div>
          <Link to="/shop" className="eyebrow link-line inline-flex items-center gap-3 self-start md:self-auto">
            View all pieces <Arrow className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-6">
          {PRODUCTS.slice(0, 5).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 120} className={i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
              <ProductCard product={p} aspect={i < 3 ? "aspect-[4/5]" : "aspect-[5/4]"} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Shop by budget */}
      <section aria-labelledby="budget-h" className="border-y border-stone bg-alabaster">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-10">
          <h2 id="budget-h" className="font-display text-3xl md:text-4xl">Shop by budget</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {PRICE_BANDS.map((b) => {
              const n = PRODUCTS.filter((p) => b.test(p.price)).length;
              return (
                <li key={b.id}>
                  <Link to={`/shop?price=${b.id}`} className="group flex items-center justify-between border border-stone p-6 transition-colors hover:border-obsidian">
                    <span><span className="block font-display text-2xl">{b.label}</span><span className="eyebrow mt-2 block !text-[0.66rem] text-ash">{n} pieces</span></span>
                    <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-stone">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="eyebrow text-bronze">How it works</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">Three choices. One piece, entirely yours.</h2>
          </Reveal>
          <ol className="mt-20 grid gap-px bg-obsidian/15 lg:grid-cols-3">
            <Reveal as="li" className="bg-stone p-8 md:p-12">
              <p className="font-display text-7xl text-bronze/80">01</p>
              <h3 className="mt-6 text-3xl">Choose your piece</h3>
              <p className="mt-4 leading-relaxed text-ash">From a single floating diamond to a full gradient bar, find the silhouette that feels like you.</p>
              <ul className="mt-8 flex flex-wrap gap-2">
                {TIERS.map((t) => (
                  <li key={t} className="eyebrow border border-obsidian/40 px-4 py-2 !text-[0.66rem]">{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="li" delay={120} className="bg-stone p-8 md:p-12">
              <p className="font-display text-7xl text-bronze/80">02</p>
              <h3 className="mt-6 text-3xl">Choose your color</h3>
              <p className="mt-4 leading-relaxed text-ash">Pick the laboratory-grown diamond shade that sings against your skin, from emerald green to champagne.</p>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Diamond colours">
                {DIAMOND_SWATCHES.map(([name, color]) => (
                  <li key={name} className="h-7 w-7 rounded-full border border-obsidian/30" style={{ background: color }} title={name} />
                ))}
              </ul>
            </Reveal>
            <Reveal as="li" delay={240} className="bg-stone p-8 md:p-12">
              <p className="font-display text-7xl text-bronze/80">03</p>
              <h3 className="mt-6 text-3xl">Choose your gold</h3>
              <p className="mt-4 leading-relaxed text-ash">Solid gold in 14k, 18k, 22k or 24k, in yellow, white or rose, made to order for you in Philadelphia.</p>
              <ul className="mt-8 flex gap-3">
                {METALS.map((m) => (
                  <li key={m.id} className="flex items-center gap-2">
                    <span className="h-7 w-7 rounded-full border border-obsidian/30" style={{ background: m.color }} />
                    <span className="eyebrow !text-[0.66rem]">{m.short}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </ol>
          <p className="mt-10 text-center text-ash">
            Every piece is made to order and ships in approximately 3–4 weeks, fully insured.
          </p>
        </div>
      </section>

      {/* Brand story */}
      <section className="on-dark grid bg-obsidian text-alabaster lg:grid-cols-2">
        <div className="img-zoom relative min-h-[28rem] overflow-hidden lg:min-h-[44rem]">
          <img src="/static/stock_mgh-portrait-7e506f-2.jpg" alt="A smiling woman with deep brown skin and a voluminous afro, glowing in gold earrings, collar and cuff" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" />
        </div>
        <div className="flex items-center px-5 py-20 md:px-16 lg:px-20 lg:py-28">
          <Reveal className="max-w-xl">
            <p className="eyebrow text-gold">The house · Philadelphia, PA</p>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-6xl">Gold that was made <em className="text-gold">for your glow.</em></h2>
            <p className="mt-8 text-lg leading-relaxed text-mist">
              Minah’s Gold House is a Philadelphia fine jewelry house. We design everyday fine jewelry in solid gold that celebrate rich, radiant skin: low-profile, snag-free and set with color you choose.
            </p>
            <p className="mt-5 text-lg leading-relaxed text-mist">
              Every diamond is grown in a laboratory: chemically identical to a mined diamond, ethically sourced and set by hand to order.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-mist/25 pt-8">
              {[["14–24k", "Solid gold"], ["6", "Diamond colours"], ["3–4 wks", "Made to order"]].map(([a, b]) => (
                <div key={b}>
                  <dt className="font-display text-2xl text-gold md:text-3xl">{a}</dt>
                  <dd className="eyebrow mt-2 !text-[0.62rem] !tracking-[0.18em] text-mist">{b}</dd>
                </div>
              ))}
            </dl>
            <Link to="/our-craft" className="btn btn-line mt-10 text-alabaster">Our story</Link>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-h" className="mx-auto max-w-3xl px-5 pt-24 md:pt-32">
        <Reveal>
          <p className="eyebrow text-bronze">Good to know</p>
          <h2 id="faq-h" className="mt-4 font-display text-4xl leading-tight md:text-5xl">Questions, answered.</h2>
          <div className="mt-10 border-t border-stone">
            {FAQ.map(([q, a]) => (
              <details key={q} className="group border-b border-stone">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg [&::-webkit-details-marker]:hidden">
                  <span>{q}</span><span aria-hidden="true" className="text-2xl transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 leading-relaxed text-ash">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-5 py-24 text-center md:py-36">
        <Reveal>
          <p className="eyebrow text-bronze">Private releases</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Be the first to know.</h2>
          <p className="mx-auto mt-5 max-w-lg text-lg leading-relaxed text-ash">
            New pieces and rare colors are released in small numbers. Join the list for early, private access.
          </p>
          <div className="mx-auto mt-10 max-w-xl text-left"><Newsletter /></div>
        </Reveal>
      </section>
    </>
  );
}
