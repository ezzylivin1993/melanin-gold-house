import { Link } from "react-router";
import Reveal from "../lib/Reveal";
import useTitle from "../lib/useTitle";
import { CRAFT_NOTE } from "../data/shop";

const steps = [
  ["Design", "Each piece begins as a fine sketch and a wax model, refined until it sits comfortably and moves with you."],
  ["Cast", "Solid gold (14k to 24k) in yellow, white or rose is cast low and dense, then chased by hand for a smooth, snag-free finish."],
  ["Set", "Laboratory-grown diamonds in the colors you choose are bezel- or flush-set under magnification."],
  ["Finish", "Every piece is polished by hand, inspected stone by stone and insured before it leaves Philadelphia."],
];

export default function Craft() {
  useTitle("Our Story", "How Minah’s Gold House designs and makes solid gold jewelry with lab-grown diamonds in Philadelphia.");
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-obsidian text-alabaster">
        <img src="/static/stock_craft-bench-f53139-2.jpg" alt="A gold ring with a dark gemstone on a jeweller’s workbench" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/40" />
        <div className="mx-auto max-w-7xl px-5 py-32 md:px-10 md:py-48">
          <p className="eyebrow rise text-gold">Our story</p>
          <h1 className="rise rise-2 mt-5 max-w-4xl font-display text-5xl leading-[1.05] md:text-8xl">Made slowly, <em className="text-gold">on purpose.</em></h1>
          <p className="rise rise-3 mt-8 max-w-xl text-lg leading-relaxed text-mist md:text-xl">Minah’s Gold House is a Philadelphia fine jewelry house, made for everyday gold that glows on rich, radiant skin.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <Reveal><h2 className="font-display text-4xl leading-tight md:text-5xl">Quiet luxury, made personal.</h2></Reveal>
        <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-ash">
          <p>We design fine jewelry that carries the drama of a statement piece and the ease of a favorite chain. Low-profile settings and solid gold mean each piece sits comfortably against the skin, so it can be worn every day, to the office, to brunch and to dinner.</p>
          <p>Every stone is chosen to be personal. The color at the center of your piece, from emerald green to champagne, turns a beautiful object into something that is unmistakably yours.</p>
        </Reveal>
      </section>

      <section aria-labelledby="note-h" className="border-y border-stone bg-alabaster">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 md:px-10 md:py-28 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal>
            <p className="eyebrow text-bronze">From the bench</p>
            <h2 id="note-h" className="mt-4 font-display text-4xl leading-tight md:text-5xl">Why we build it the way we do.</h2>
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-ash">
            {CRAFT_NOTE.map((t) => <p key={t}>{t}</p>)}
            <p className="font-display text-xl italic text-obsidian">— The Minah’s Gold House workshop, Philadelphia</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-stone">
        <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
          <Reveal><p className="eyebrow text-bronze">The process</p><h2 className="mt-4 font-display text-4xl md:text-6xl">From sketch to wrist.</h2></Reveal>
          <ol className="mt-16 grid gap-px bg-obsidian/15 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 100} className="bg-stone p-8">
                <p className="font-display text-5xl text-bronze/80">0{i + 1}</p>
                <h3 className="mt-5 text-2xl">{t}</h3>
                <p className="mt-3 leading-relaxed text-ash">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2">
        <Reveal className="img-zoom aspect-[4/5] overflow-hidden bg-stone">
          <img src="/static/stock_mgh-portrait-7e506f-0.jpg" alt="A woman with copper locs and gold glitter on her cheek, wearing a fine bracelet and necklace" loading="lazy" className="h-full w-full object-cover" />
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow text-bronze">Why lab-grown</p>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Real diamonds, with a clear conscience.</h2>
          <p className="mt-6 text-lg leading-relaxed text-ash">Lab-grown diamonds are chemically, physically and optically identical to mined diamonds. They are simply grown above ground, with a traceable origin and a smaller footprint. Our colorless stones are E–F color, and every piece is clearly described as laboratory-grown.</p>
          <p className="mt-5 text-lg leading-relaxed text-ash">Our gold is solid, in your choice of 14k to 24k, made to order in Philadelphia, so we create only what is wanted.</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link to="/shop" className="btn btn-dark">Explore the Collection</Link>
            <Link to="/client-care#commission" className="btn btn-line">Request a custom piece</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
