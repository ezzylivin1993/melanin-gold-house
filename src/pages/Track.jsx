import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Check from "icon:check";
import { postJson } from "../lib/api";
import { STATUS_STEPS, money } from "../data/shop";

export default function Track() {
  const [params] = useSearchParams();
  const [num, setNum] = useState(params.get("order") || "");
  const [email, setEmail] = useState("");
  const [res, setRes] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { document.title = "Track your order — Minah’s Gold House"; }, []);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError(""); setRes(null);
    try {
      setRes(await postJson("/api/track", { order_number: num, email }));
    } catch {
      setError("We couldn’t find an order with those details. Please check your order number and email address.");
    }
    setBusy(false);
  }

  const idx = res ? STATUS_STEPS.findIndex((s) => s.id === res.status) : -1;

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <p className="eyebrow text-bronze">Order tracking</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">Where is my piece?</h1>
      <p className="mt-5 text-lg text-ash">Enter the order number from your confirmation email, together with the email address you used.</p>
      <form onSubmit={submit} className="mt-10 grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="t-num" className="field-label">Order number</label>
          <input id="t-num" required value={num} onChange={(e) => setNum(e.target.value)} className="field" placeholder="MGH-XXXXXX" autoComplete="off" />
        </div>
        <div>
          <label htmlFor="t-email" className="field-label">Email</label>
          <input id="t-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="field" autoComplete="email" />
        </div>
        <div className="sm:col-span-2"><button className="btn btn-dark" disabled={busy}>{busy ? "Searching…" : "Track order"}</button></div>
      </form>
      {error && <p role="alert" className="error-text mt-6">{error}</p>}

      {res && (
        <div className="mt-14 border border-stone p-6 md:p-10" role="status">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-3xl">{res.order_number}</h2>
            <p className="text-ash">{money(res.subtotal)}</p>
          </div>
          {res.estimated_ship && <p className="mt-2 text-ash">Estimated dispatch: {res.estimated_ship}</p>}
          <ol className="mt-8 space-y-6">
            {STATUS_STEPS.map((s, i) => (
              <li key={s.id} className="flex gap-4">
                <span aria-hidden="true" className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${i <= idx ? "border-obsidian bg-obsidian text-alabaster" : "border-mist"}`}>
                  {i <= idx && <Check className="h-4 w-4" />}
                </span>
                <div>
                  <p className={i <= idx ? "font-normal" : "text-ash"}>{s.label}{i === idx && <span className="sr-only"> (current step)</span>}</p>
                  {i === idx && <p className="mt-1 text-ash">{s.text}</p>}
                </div>
              </li>
            ))}
          </ol>
          {(res.tracking_number || res.tracking_url) && (
            <p className="mt-8 border-t border-stone pt-6">
              {res.tracking_number && <>Tracking number: <strong className="font-medium">{res.tracking_number}</strong>. </>}
              {res.tracking_url?.startsWith("https://") && <a href={res.tracking_url} target="_blank" rel="noreferrer" className="link-line">Follow your parcel</a>}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
