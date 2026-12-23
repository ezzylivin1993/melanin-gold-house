import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="eyebrow text-bronze">404</p>
      <h1 className="mt-4 font-display text-5xl">This page has slipped away.</h1>
      <p className="mt-5 text-lg text-ash">Let us take you back to the collection.</p>
      <Link to="/shop" className="btn btn-dark mt-10">Explore the Collection</Link>
    </section>
  );
}
