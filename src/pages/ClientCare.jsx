import { useEffect, useState } from "react";
import { useLocation } from "react-router";
import Plus from "icon:plus";
import { postJson } from "../lib/api";

const faqs = [
  ["Made-to-Order Lead Times", "Every piece is made to order for you in Philadelphia and ships in approximately 3–4 weeks, covering custom stone setting, quality inspection and insured delivery. We email you as soon as your piece enters the workshop and again when it ships."],
  ["Insured Shipping", "All orders ship fully insured with signature on delivery, at no extra cost. You will receive a tracking link by email the day your piece leaves our workshop, and you can follow your order any time on the Track Order page."],
  ["Returns & Resizing", "Unworn pieces may be returned within 30 days. Because every piece is made specifically for you, made-to-order pieces can’t be returned, but we will resize chains and repair manufacturing faults free of charge."],
  ["Jewelry Care", "Wipe with a soft cloth after wearing and clean occasionally in warm water with a drop of mild soap and a soft brush. Remove before swimming, exercise or using household chemicals, and store each piece separately in its pouch."],
  ["Are lab-grown diamonds real?", "Yes. They are real diamonds with the same chemical composition and brilliance as mined stones, grown in a laboratory. We always describe them clearly as lab-grown."],
];

function Item({ q, a }) {
  const [open, setOpen] = useState(false);
  const id = q.replace(/\W+/g, "-").toLowerCase();
  return (
    <div className="border-b border-stone">
      <h3>
        <button type="button" id={`${id}-b`} aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen(!open)} className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left">
          <span className="font-display text-xl md:text-2xl">{q}</span>
          <Plus className={`h-5 w-5 shrink-0 transition-transform ${open ? "rotate-45" : ""}`} aria-hidden="true" />
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-b`} hidden={!open} className="pb-6 text-lg leading-relaxed text-ash">{a}</div>
    </div>
  );
}

function ContactForm() {
  const [v, setV] = useState({ name: "", email: "", phone: "", topic: "Custom commission", message: "" });
  const [errors, setErrors] = useState({});
  const [state, setState] = useState("idle");
  const [fail, setFail] = useState("");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (!v.name.trim()) err.name = "Please tell us your name.";
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) err.email = "Please enter a valid email address.";
    if (!v.message.trim()) err.message = "Please tell us a little about what you have in mind.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setState("sending"); setFail("");
    try {
      await postJson("/api/enquiries", v);
      setState("done");
    } catch {
      setState("idle");
      setFail("We couldn’t send your message just now. Please try again in a moment.");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="border border-gold bg-gold/10 p-10 text-center">
        <p className="font-display text-3xl">Thank you, {v.name.split(" ")[0]}.</p>
        <p className="mt-3 text-lg text-ash">Your message has reached our Philadelphia studio. We reply personally within one working day.</p>
      </div>
    );
  }

  const f = (id, label, props = {}) => (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <input id={id} value={v[id]} onChange={set(id)} className="field" aria-invalid={errors[id] ? "true" : undefined} aria-describedby={errors[id] ? `${id}-e` : undefined} {...props} />
      {errors[id] && <p id={`${id}-e`} className="error-text">{errors[id]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        {f("name", "Full name", { autoComplete: "name" })}
        {f("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {f("phone", "Phone (optional)", { type: "tel", autoComplete: "tel" })}
        <div>
          <label htmlFor="topic" className="field-label">I’d like to</label>
          <select id="topic" value={v.topic} onChange={set("topic")} className="field">
            <option>Custom commission</option>
            <option>Private appointment</option>
            <option>Question about an order</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className="field-label">Your message</label>
        <textarea id="message" rows={6} value={v.message} onChange={set("message")} className="field" aria-invalid={errors.message ? "true" : undefined} aria-describedby={errors.message ? "message-e" : undefined} />
        {errors.message && <p id="message-e" className="error-text">{errors.message}</p>}
      </div>
      {fail && <p role="alert" className="error-text">{fail}</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-dark sm:w-fit">{state === "sending" ? "Sending…" : "Send message"}</button>
    </form>
  );
}

export default function ClientCare() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <>
      <section className="bg-stone">
        <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <p className="eyebrow text-bronze">Client care</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-tight md:text-7xl">Here, for every question.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ash">Lead times, shipping, care and commissions, answered plainly.</p>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-16 px-5 py-20 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:gap-24 lg:py-28">
        <section aria-labelledby="faq-h">
          <h2 id="faq-h" className="font-display text-3xl md:text-4xl">Frequently asked</h2>
          <div className="mt-8 border-t border-stone">{faqs.map(([q, a]) => <Item key={q} q={q} a={a} />)}</div>
        </section>
        <section id="commission" aria-labelledby="contact-h" className="scroll-mt-32 lg:border-l lg:border-stone lg:pl-16">
          <p className="eyebrow text-bronze">Private &amp; custom commissions</p>
          <h2 id="contact-h" className="mt-3 font-display text-3xl md:text-4xl">Tell us what you imagine.</h2>
          <p className="mb-8 mt-4 text-lg leading-relaxed text-ash">A custom stone sequence, a special-occasion piece, a gift with a story: we’d love to hear about it. Every message is saved and answered personally.</p>
          <ContactForm />
        </section>
      </div>
    </>
  );
}
