import { Link } from "react-router";

const rows = [
  ["Under 6\"", "6.5\" (use the extender's first link)"],
  ["6\" – 6.5\"", "6.5\" + 1\" extender (standard)"],
  ["6.5\" – 7\"", "7.0\" + 1\" extender"],
];

// Shown beside the metal selector so shoppers can size before they choose.
export default function SizingGuide() {
  return (
    <details className="group mt-4 border border-stone bg-stone/30">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 [&::-webkit-details-marker]:hidden">
        <span className="eyebrow !text-[0.68rem]">Not sure of your size? Measure with string</span>
        <span aria-hidden="true" className="text-xl transition-transform group-open:rotate-45">+</span>
      </summary>
      <div className="px-4 pb-5 text-sm leading-relaxed text-ash">
        <ol className="list-decimal space-y-2 pl-5">
          <li>Wrap a piece of string or a thin strip of paper around your wrist, just above the wrist bone, snug but not tight.</li>
          <li>Mark the spot where the end meets the string.</li>
          <li>Lay the string flat and measure to your mark with a ruler. Add about 0.5&quot; for comfort.</li>
        </ol>
        <table className="mt-4 w-full border-collapse text-left">
          <caption className="sr-only">Wrist size to bracelet length</caption>
          <thead><tr className="border-b border-obsidian/40 text-obsidian"><th scope="col" className="py-2 pr-3 font-normal">Your wrist</th><th scope="col" className="py-2 font-normal">Choose</th></tr></thead>
          <tbody>{rows.map(([a, b]) => <tr key={a} className="border-b border-stone"><th scope="row" className="py-2 pr-3 font-normal text-obsidian">{a}</th><td className="py-2">{b}</td></tr>)}</tbody>
        </table>
        <p className="mt-3">Between sizes? Choose the longer length: every bracelet also has a 1&quot; extender. <Link to="/care" className="link-line">Full sizing &amp; care guide</Link></p>
      </div>
    </details>
  );
}
