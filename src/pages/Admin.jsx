import { useEffect, useMemo, useState } from "react";
import useTitle from "../lib/useTitle";
import { api, getToken, setToken } from "../lib/api";
import { STATUS_STEPS, money } from "../data/shop";

const STATUSES = [...STATUS_STEPS.map((s) => s.id), "cancelled"];
const label = (id) => STATUS_STEPS.find((s) => s.id === id)?.label || "Cancelled";

function downloadCsv(name, rows) {
  // Prefix risky leading characters so spreadsheet apps never run visitor-supplied text as a formula.
  const esc = (v) => { const t = String(v ?? ""); return `"${(/^[=+\-@\t\r]/.test(t) ? "'" + t : t).replace(/"/g, '""')}"`; };
  const blob = new Blob(["\ufeff" + rows.map((r) => r.map(esc).join(",")).join("\r\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function Admin() {
  useTitle("Studio");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("open");
  const [user, setUser] = useState(getToken() ? { email: "" } : null);
  const [creds, setCreds] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [tab, setTab] = useState("orders");
  const [data, setData] = useState({ orders: [], enquiries: [], subscribers: [], outbox: [], promos: [] });

  async function load() {
    try {
      setData(await api("/api/admin/data", { auth: true }));
    } catch (e) {
      if (e.status === 401) { setToken(""); setUser(null); } else setErr("Couldn’t load your records.");
    }
  }
  useEffect(() => { if (user) load(); }, [user]);

  async function login(e) {
    e.preventDefault(); setErr("");
    try {
      const r = await api("/api/admin/login", { method: "POST", body: creds });
      setToken(r.token);
      setUser({ email: r.email });
    } catch { setErr("Those details didn’t work. Please try again."); }
  }

  async function patch(o, changes) {
    try {
      const r = await api(`/api/admin/orders/${o.id}`, { method: "PATCH", body: changes, auth: true });
      setData((d) => ({ ...d, orders: d.orders.map((x) => (x.id === o.id ? r : x)) }));
    } catch { setErr("Couldn’t save that change."); }
  }

  const stats = useMemo(() => {
    const live = data.orders.filter((o) => o.status !== "cancelled");
    return {
      open: live.filter((o) => o.status !== "delivered").length,
      awaitingPay: live.filter((o) => o.status === "received").length,
      revenue: live.reduce((n, o) => n + (o.subtotal || 0), 0),
      avg: live.length ? live.reduce((n, o) => n + (o.subtotal || 0), 0) / live.length : 0,
    };
  }, [data.orders]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return data.orders.filter((o) => {
      if (statusFilter === "open" && ["delivered", "cancelled"].includes(o.status)) return false;
      if (!["open", "all"].includes(statusFilter) && o.status !== statusFilter) return false;
      if (!q) return true;
      return [o.order_number, o.name, o.email, o.phone, o.tracking_number].join(" ").toLowerCase().includes(q);
    });
  }, [data.orders, query, statusFilter]);

  const exportOrders = () =>
    downloadCsv("orders.csv", [
      ["Order", "Date", "Status", "Name", "Email", "Phone", "Total", "Address", "Items", "Note", "Tracking"],
      ...shown.map((o) => [o.order_number, o.created, label(o.status), o.name, o.email, o.phone, o.subtotal,
        [o.address?.line1, o.address?.line2, o.address?.city, o.address?.postcode, o.address?.country].filter(Boolean).join(", "),
        (o.items || []).map((i) => `${i.qty} x ${i.name} (${i.metal}, ${i.stone}, ${i.length})`).join("; "), o.note, o.tracking_number]),
    ]);

  if (!user) {
    return (
      <section className="mx-auto max-w-md px-5 py-24">
        <h1 className="font-display text-4xl">Studio sign-in</h1>
        <form onSubmit={login} className="mt-8 space-y-5">
          <div><label htmlFor="a-e" className="field-label">Email</label><input id="a-e" type="email" required className="field" value={creds.email} onChange={(e) => setCreds({ ...creds, email: e.target.value })} autoComplete="username" /></div>
          <div><label htmlFor="a-p" className="field-label">Password</label><input id="a-p" type="password" required className="field" value={creds.password} onChange={(e) => setCreds({ ...creds, password: e.target.value })} autoComplete="current-password" /></div>
          {err && <p role="alert" className="error-text">{err}</p>}
          <button className="btn btn-dark w-full">Sign in</button>
        </form>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-5 py-14 md:px-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl">Studio</h1>
        <button className="btn btn-line" onClick={() => { api("/api/admin/logout", { method: "POST", auth: true }).catch(() => {}); setToken(""); setUser(null); }}>Sign out</button>
      </div>
      {err && <p role="alert" className="error-text">{err}</p>}
      <div role="tablist" aria-label="Records" className="mt-8 flex gap-2 border-b border-stone">
        {[["orders", `Orders (${data.orders.length})`], ["enquiries", `Enquiries (${data.enquiries.length})`], ["subscribers", `Subscribers (${data.subscribers.length})`], ["promos", "Promo codes"], ["emails", "Email log"]].map(([id, l]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`eyebrow min-h-11 px-4 ${tab === id ? "border-b-2 border-obsidian" : "text-ash"}`}>{l}</button>
        ))}
      </div>

      {tab === "orders" && (
        <>
        <dl className="mt-8 grid grid-cols-2 gap-px border border-stone bg-stone lg:grid-cols-4">
          {[["Open orders", stats.open], ["Awaiting payment link", stats.awaitingPay], ["Booked revenue", money(stats.revenue)], ["Average order", money(stats.avg)]].map(([k, v]) => (
            <div key={k} className="bg-alabaster p-5"><dt className="eyebrow !text-[0.62rem] text-ash">{k}</dt><dd className="mt-2 font-display text-3xl">{v}</dd></div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-end gap-4">
          <div className="min-w-56 flex-1"><label htmlFor="o-q" className="field-label">Search orders</label><input id="o-q" type="search" className="field" placeholder="Order #, name, email, tracking" value={query} onChange={(e) => setQuery(e.target.value)} /></div>
          <div className="w-52"><label htmlFor="o-s" className="field-label">Show</label>
            <select id="o-s" className="field" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="open">Open orders</option><option value="all">Everything</option>
              {STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}
            </select></div>
          <button type="button" className="btn btn-line" onClick={exportOrders} disabled={!shown.length}>Export CSV</button>
        </div>
        <p className="mt-4 text-ash" role="status">{shown.length} of {data.orders.length} orders</p>
        <ul className="mt-4 space-y-6">
          {data.orders.length === 0 && <li className="text-ash">No orders yet.</li>}
          {data.orders.length > 0 && shown.length === 0 && <li className="text-ash">No orders match.</li>}
          {shown.map((o) => (
            <li key={o.id} className="border border-stone p-6">
              <div className="flex flex-wrap justify-between gap-2">
                <p className="font-display text-2xl">{o.order_number} · {money(o.subtotal)}{o.promo_code ? <span className="text-base text-ash"> · {o.promo_code} (−{money(o.discount)})</span> : null}</p>
                <p className="text-ash">{new Date(o.created).toLocaleString("en-GB")}</p>
              </div>
              <p className="mt-2">{o.name} · {o.email}{o.phone ? ` · ${o.phone}` : ""}</p>
              <p className="text-ash">{[o.address?.line1, o.address?.line2, o.address?.city, o.address?.postcode, o.address?.country].filter(Boolean).join(", ")}</p>
              <ul className="mt-3 text-sm">{(o.items || []).map((i, n) => <li key={n}>{i.qty} × {i.name} — {i.metal}, {i.stone} {i.length}</li>)}</ul>
              {o.note && <p className="mt-2 text-sm italic">Note: {o.note}</p>}
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div><label htmlFor={`s-${o.id}`} className="field-label">Status</label>
                  <select id={`s-${o.id}`} className="field" value={o.status} onChange={(e) => patch(o, { status: e.target.value })}>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select></div>
                <div><label htmlFor={`t-${o.id}`} className="field-label">Tracking number</label>
                  <input id={`t-${o.id}`} className="field" defaultValue={o.tracking_number} onBlur={(e) => e.target.value !== o.tracking_number && patch(o, { tracking_number: e.target.value })} /></div>
                <div><label htmlFor={`u-${o.id}`} className="field-label">Tracking link</label>
                  <input id={`u-${o.id}`} className="field" defaultValue={o.tracking_url} placeholder="https://" onBlur={(e) => e.target.value !== o.tracking_url && patch(o, { tracking_url: e.target.value })} /></div>
              </div>
            </li>
          ))}
        </ul>
        </>
      )}
      {tab === "enquiries" && (
        <ul className="mt-8 space-y-4">
          {data.enquiries.length === 0 && <li className="text-ash">No enquiries yet.</li>}
          {data.enquiries.map((q) => (
            <li key={q.id} className="border border-stone p-6">
              <p className="font-display text-xl">{q.name} <span className="text-base text-ash">· {q.topic}</span></p>
              <p className="text-ash">{q.email}{q.phone ? ` · ${q.phone}` : ""} · {new Date(q.created).toLocaleString("en-GB")}</p>
              <p className="mt-3 whitespace-pre-wrap">{q.message}</p>
              <label className="mt-4 flex min-h-11 items-center gap-3">
                <input type="checkbox" className="h-4 w-4 accent-obsidian" checked={q.handled} onChange={async (e) => {
                  try {
                    const r = await api(`/api/admin/enquiries/${q.id}`, { method: "PATCH", body: { handled: e.target.checked }, auth: true });
                    setData((d) => ({ ...d, enquiries: d.enquiries.map((x) => (x.id === q.id ? r : x)) }));
                  } catch { setErr("Couldn’t save that change."); }
                }} /> Replied</label>
            </li>
          ))}
        </ul>
      )}
      {tab === "subscribers" && (
        <>
        <button type="button" className="btn btn-line mt-8" disabled={!data.subscribers.length} onClick={() => downloadCsv("subscribers.csv", [["Email", "Source", "Joined"], ...data.subscribers.map((s) => [s.email, s.source, s.created])])}>Export CSV</button>
        <ul className="mt-8 divide-y divide-stone border border-stone">
          {data.subscribers.length === 0 && <li className="p-4 text-ash">No subscribers yet.</li>}
          {data.subscribers.map((s) => <li key={s.id} className="flex justify-between p-4"><span>{s.email}</span><span className="text-ash">{new Date(s.created).toLocaleDateString("en-GB")}</span></li>)}
        </ul>
        </>
      )}
      {tab === "promos" && (
        <div className="mt-8">
          <form className="grid gap-4 sm:grid-cols-5" onSubmit={async (e) => {
            e.preventDefault(); setErr("");
            const f = Object.fromEntries(new FormData(e.currentTarget));
            try {
              const p = await api("/api/admin/promos", { method: "POST", body: f, auth: true });
              setData((d) => ({ ...d, promos: [{ ...p, active: !!p.active }, ...d.promos] })); e.currentTarget.reset();
            } catch (x) { setErr(x.data?.error || "Couldn’t create that code."); }
          }}>
            <div><label htmlFor="p-c" className="field-label">Code</label><input id="p-c" name="code" required className="field" placeholder="WELCOME10" /></div>
            <div><label htmlFor="p-k" className="field-label">Type</label><select id="p-k" name="kind" className="field"><option value="percent">Percent off</option><option value="amount">Dollars off</option></select></div>
            <div><label htmlFor="p-v" className="field-label">Value</label><input id="p-v" name="value" type="number" min="1" step="1" required className="field" /></div>
            <div><label htmlFor="p-m" className="field-label">Max uses</label><input id="p-m" name="max_uses" type="number" min="1" className="field" placeholder="Unlimited" /></div>
            <div className="flex items-end"><button className="btn btn-dark w-full">Add code</button></div>
          </form>
          <ul className="mt-8 divide-y divide-stone border border-stone">
            {data.promos.length === 0 && <li className="p-4 text-ash">No promo codes yet.</li>}
            {data.promos.map((p) => (
              <li key={p.code} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <span><strong className="font-medium">{p.code}</strong> · {p.kind === "percent" ? `${p.value}% off` : `$${p.value} off`} · used {p.uses}{p.max_uses ? ` of ${p.max_uses}` : ""}</span>
                <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-4 w-4 accent-obsidian" checked={p.active} onChange={async (e) => {
                  try {
                    const r = await api(`/api/admin/promos/${p.code}`, { method: "PATCH", body: { active: e.target.checked }, auth: true });
                    setData((d) => ({ ...d, promos: d.promos.map((x) => (x.code === p.code ? r : x)) }));
                  } catch { setErr("Couldn’t save that change."); }
                }} /> Active</label>
              </li>
            ))}
          </ul>
        </div>
      )}
      {tab === "emails" && (
        <div className="mt-8">
          <p className="text-ash">Every customer email is recorded here. Items marked “not sent” need an email provider: set <code>EMAIL_WEBHOOK_URL</code> on the server.</p>
          <ul className="mt-4 divide-y divide-stone border border-stone">
            {data.outbox.length === 0 && <li className="p-4 text-ash">No emails yet.</li>}
            {data.outbox.map((m) => (
              <li key={m.id} className="flex flex-wrap justify-between gap-2 p-4">
                <span>{m.subject} <span className="text-ash">· {m.to_email}</span></span>
                <span className={m.sent_at ? "text-ash" : "error-text !mt-0"}>{m.sent_at ? "Sent" : m.error ? `Not sent: ${m.error}` : "Not sent (no provider set)"}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
