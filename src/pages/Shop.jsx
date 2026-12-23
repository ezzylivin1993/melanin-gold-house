import { useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import Filter from "icon:sliders-horizontal";
import Search from "icon:search";
import useTitle from "../lib/useTitle";
import ProductCard from "../components/ProductCard";
import { PRODUCTS, METALS, TIERS, PRICE_BANDS, SORTS, sortProducts, searchProducts } from "../data/shop";

function Group({ legend, name, value, options, onChange }) {
  return (
    <fieldset className="border-t border-stone py-6">
      <legend className="eyebrow float-left mb-4 w-full">{legend}</legend>
      <div className="clear-both space-y-1">
        {[{ value: "", label: "All" }, ...options].map((o) => {
          const id = `${name}-${o.value || "all"}`;
          return (
            <div key={id}>
              <label htmlFor={id} className="flex min-h-9 cursor-pointer items-center gap-3 py-1 text-base">
                <input
                  id={id} type="radio" name={name} value={o.value} checked={value === o.value}
                  onChange={() => onChange(name, o.value)} className="h-4 w-4 accent-obsidian"
                />
                {o.swatch && <span aria-hidden="true" className="h-4 w-4 rounded-full border border-obsidian/30" style={{ background: o.swatch }} />}
                <span className={value === o.value ? "font-normal" : "text-ash"}>{o.label}</span>
              </label>
            </div>
          );
        })}
      </div>
    </fieldset>
  );
}

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [show, setShow] = useState(false);
  useTitle("The Collection", "Shop made-to-order fine jewelry in solid 14k gold with lab-grown diamonds. Filter by collection, price and metal.");
  const q = params.get("q") || "";
  const sort = params.get("sort") || "featured";
  const f = {
    tier: params.get("tier") || "",
    price: params.get("price") || "",
    metal: params.get("metal") || "",
  };

  const set = (name, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value); else next.delete(name);
    setParams(next, { replace: true });
  };

  const list = useMemo(
    () =>
      sortProducts(
        searchProducts(
          PRODUCTS.filter(
            (p) =>
              (!f.tier || p.tier === f.tier) &&
              (!f.price || PRICE_BANDS.find((b) => b.id === f.price)?.test(p.price) !== false),
          ),
          q,
        ),
        sort,
      ),
    [f.tier, f.price, q, sort],
  );
  const active = Object.values(f).filter(Boolean).length + (q ? 1 : 0);

  return (
    <>
      <section className="bg-stone">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <p className="eyebrow text-bronze">The Collection</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight md:text-7xl">Fine jewelry in solid gold.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">
            Every piece is made to order in Philadelphia, in your choice of gold and diamond color. Ships in approximately 3–4 weeks, fully insured.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-x-14 px-5 py-14 md:px-10 lg:grid-cols-[15rem_1fr]">
        <div>
          <button
            type="button" onClick={() => setShow((s) => !s)} aria-expanded={show} aria-controls="filters"
            className="btn btn-line w-full lg:hidden"
          >
            <Filter className="h-4 w-4" aria-hidden="true" /> Filters{active ? ` (${active})` : ""}
          </button>
          <form id="filters" onSubmit={(e) => e.preventDefault()} className={`${show ? "block" : "hidden"} mt-4 lg:mt-0 lg:block`} aria-label="Filter the collection">
            <Group legend="Collection" name="tier" value={f.tier} onChange={set}
              options={TIERS.map((t) => ({ value: t, label: t }))} />
            <Group legend="Price" name="price" value={f.price} onChange={set}
              options={PRICE_BANDS.map((b) => ({ value: b.id, label: b.label }))} />
            <Group legend="Preview in metal" name="metal" value={f.metal} onChange={set}
              options={METALS.map((m) => ({ value: m.id, label: m.label, swatch: m.color }))} />
            {active > 0 && (
              <button type="button" onClick={() => setParams({}, { replace: true })} className="eyebrow link-line border-t border-stone pt-6">
                Clear all filters
              </button>
            )}
          </form>
        </div>

        <section aria-label="Products">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <label htmlFor="shop-q" className="sr-only">Search the collection</label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ash" aria-hidden="true" />
              <input id="shop-q" type="search" value={q} onChange={(e) => set("q", e.target.value)} placeholder="Search: hoop, bar, marquise, initial…" className="field !pl-10" />
            </div>
            <div className="sm:w-56">
              <label htmlFor="shop-sort" className="field-label">Sort by</label>
              <select id="shop-sort" value={sort} onChange={(e) => set("sort", e.target.value === "featured" ? "" : e.target.value)} className="field">
                {SORTS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
              </select>
            </div>
          </div>
          <p className="mb-8 text-ash" role="status">{list.length} {list.length === 1 ? "piece" : "pieces"}{q ? ` for “${q}”` : ""}</p>
          {list.length === 0 ? (
            <div className="border border-stone p-12 text-center">
              <p className="font-display text-3xl">No pieces match those filters.</p>
              <button type="button" onClick={() => setParams({}, { replace: true })} className="btn btn-dark mt-8">Clear filters</button>
            </div>
          ) : (
            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p) => (
                <ProductCard key={p.slug} product={p} metal={f.metal} />
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  );
}
