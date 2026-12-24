import { Link } from "react-router";
import ProductCard from "../components/ProductCard";
import useTitle from "../lib/useTitle";
import { useWishlist } from "../lib/wishlist";
import { productBySlug, money } from "../data/shop";

export default function Saved() {
  useTitle("Saved pieces", "The pieces you have saved at Minah’s Gold House.");
  const { slugs } = useWishlist();
  const list = slugs.map(productBySlug).filter(Boolean);
  const total = list.reduce((n, p) => n + p.price, 0);
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-24">
      <p className="eyebrow text-bronze">Your wishlist</p>
      <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">Saved pieces</h1>
      {list.length === 0 ? (
        <div className="mt-12 border border-stone p-12 text-center">
          <p className="font-display text-3xl">Nothing saved yet.</p>
          <p className="mt-3 text-ash">Tap the heart on any piece to keep it here. Saved pieces stay on this device.</p>
          <Link to="/shop" className="btn btn-dark mt-8">Explore the Collection</Link>
        </div>
      ) : (
        <>
          <p className="mt-6 text-ash" role="status">{list.length} {list.length === 1 ? "piece" : "pieces"} · {money(total)} together</p>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </>
      )}
    </section>
  );
}
