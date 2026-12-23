import { Link, useLocation } from "react-router";
import { money } from "../data/shop";

export default function Confirmation() {
  const { state } = useLocation();
  if (!state?.number) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-32 text-center">
        <h1 className="font-display text-5xl">Looking for an order?</h1>
        <Link to="/track" className="btn btn-dark mt-10">Track an order</Link>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-3xl px-5 py-24 text-center md:py-32">
      <p className="eyebrow text-bronze">Order received</p>
      <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">Thank you, {state.name.split(" ")[0]}.</h1>
      <p className="mt-8 text-lg leading-relaxed text-ash">
        Your order <strong className="font-medium text-obsidian">{state.number}</strong> ({money(state.total)}) is with our Philadelphia studio. A confirmation has been emailed to {state.email}, including a link to follow your order. If it hasn’t arrived in a few minutes, please check your spam folder.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-ash">Next, we’ll email you a secure payment link. Your order ships in approximately 3–4 weeks, fully insured.</p>
      <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
        <Link to={`/track?order=${state.number}`} className="btn btn-dark">Track your order</Link>
        <Link to="/shop" className="btn btn-line">Continue browsing</Link>
      </div>
    </section>
  );
}
