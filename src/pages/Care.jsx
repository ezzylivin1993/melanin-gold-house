import { Link } from "react-router";
import useTitle from "../lib/useTitle";

const sizes = [["Under 6\"", "6.5\" with the extender at the first link"], ["6\" – 6.5\"", "6.5\" + 1\" extender (standard)"], ["6.5\" – 7\"", "7.0\" + 1\" extender"]];
const care = [
  ["Wear it", "Solid gold doesn’t tarnish or flake. 24k is pure gold and noticeably softer, so it suits lighter, careful wear. It’s made for everyday wear, showers and workouts included."],
  ["Clean it", "Soak in warm water with a drop of mild soap for 15 minutes, brush gently with a soft toothbrush, rinse and pat dry."],
  ["Store it", "Keep pieces separate in a soft pouch so harder stones don’t scratch gold, and chains don’t tangle."],
  ["Avoid", "Chlorine bleach and pool chlorine can dull gold over time. Remove pieces for heavy lifting or gardening."],
  ["Service", "Contact us any time for a complimentary inspection of settings and clasps."],
];

export default function Care() {
  useTitle("Care & Sizing", "How to find your bracelet length and care for solid gold and lab-grown diamond jewelry.");
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <p className="eyebrow text-bronze">Care & Sizing</p>
      <h1 className="mt-4 font-display text-5xl leading-tight md:text-6xl">Wear it well, for years.</h1>

      <h2 className="mt-16 font-display text-3xl">Find your bracelet length</h2>
      <p className="mt-4 text-lg leading-relaxed text-ash">Wrap a soft tape (or a strip of paper, then measure it) around your wrist just above the wrist bone. Add about half an inch for a comfortable fit. Every bracelet includes a 1&quot; extender for adjusting.</p>
      <table className="mt-8 w-full border-collapse text-left">
        <caption className="sr-only">Wrist size to bracelet length</caption>
        <thead><tr className="border-b border-obsidian"><th scope="col" className="eyebrow py-3 !text-[0.68rem]">Your wrist</th><th scope="col" className="eyebrow py-3 !text-[0.68rem]">Choose</th></tr></thead>
        <tbody>{sizes.map(([a, b]) => <tr key={a} className="border-b border-stone"><th scope="row" className="py-4 font-normal">{a}</th><td className="py-4 text-ash">{b}</td></tr>)}</tbody>
      </table>

      <h2 className="mt-16 font-display text-3xl">Caring for your gold</h2>
      <dl className="mt-6 divide-y divide-stone border-y border-stone">
        {care.map(([t, d]) => (
          <div key={t} className="grid gap-2 py-5 sm:grid-cols-[8rem_1fr]"><dt className="eyebrow">{t}</dt><dd className="text-ash">{d}</dd></div>
        ))}
      </dl>
      <div className="mt-14 flex flex-col gap-4 sm:flex-row">
        <Link to="/shop" className="btn btn-dark">Shop the Collection</Link>
        <Link to="/client-care" className="btn btn-line">Ask the studio</Link>
      </div>
    </section>
  );
}
