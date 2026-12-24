import { Link } from "react-router";
import { money } from "../data/shop";
import SaveButton from "./SaveButton";

export default function ProductCard({ product, metal, stone, className = "", aspect = "aspect-[4/5]" }) {
  const qs = new URLSearchParams();
  if (metal) qs.set("metal", metal);
  if (stone) qs.set("stone", stone);
  const q = qs.toString();
  return (
    <article className={`group relative ${className}`}>
      <Link to={`/shop/${product.slug}${q ? `?${q}` : ""}`} className="block">
        <div className={`img-zoom relative overflow-hidden bg-stone ${aspect}`}>
          <img src={product.image} alt={`${product.name} in solid gold`} loading="lazy" className="h-full w-full object-cover" />
          <span className="eyebrow absolute left-4 top-4 bg-alabaster/90 px-3 py-1.5 text-obsidian">Made to order</span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl leading-snug md:text-2xl">{product.name}</h3>
            <p className="eyebrow mt-2 text-ash">{product.tier}</p>
          </div>
          <p className="shrink-0 pt-1 text-base"><span className="eyebrow mr-1 !text-[0.6rem] text-ash">From</span>{money(product.price)}</p>
        </div>
      </Link>
      <SaveButton slug={product.slug} name={product.shortName || product.name} className="absolute right-3 top-3 z-10" />
    </article>
  );
}
