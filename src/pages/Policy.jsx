import { useParams } from "react-router";
import NotFound from "./NotFound";

const docs = {
  shipping: {
    title: "Shipping Policy",
    body: [
      ["Made to order", "Every Minah’s Gold House piece is made for you in Philadelphia and ships in approximately 3–4 weeks."],
      ["Insured delivery", "All parcels are fully insured and require a signature on delivery. Insured delivery is complimentary on every order."],
      ["Tracking", "We email you a tracking link on the day your piece ships. You can also follow your order on our Track Order page with your order number and email address."],
    ],
  },
  returns: {
    title: "Return Policy",
    body: [
      ["Unworn pieces", "Unworn pieces may be returned within 30 days of delivery for a full refund, provided they are in their original condition and packaging."],
      ["Made-to-order pieces", "Made-to-order pieces are made specifically for you and can’t be returned. We will repair any manufacturing fault free of charge."],
      ["Resizing", "We resize chains free of charge within 60 days. Contact Client Care to arrange it."],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    body: [
      ["What we collect", "We collect only what we need to make and deliver your order and to reply to your enquiries: your name, email address, delivery address and any message you send us."],
      ["How we use it", "Your details are used to process your order, send order updates and, if you have joined our list, share occasional news. We never sell your data."],
      ["Your rights", "You may ask us to see, correct or delete your information at any time by contacting Client Care."],
    ],
  },
  terms: {
    title: "Terms of Service",
    body: [
      ["Orders", "An order is confirmed once we email you a payment link and receive your payment. Prices are in US dollars."],
      ["Made to order", "Lead times are estimates. We will always tell you if your piece will take longer than expected."],
      ["Lab-grown diamonds", "All diamonds are laboratory-grown and are described as such on every product page."],
    ],
  },
};

export default function Policy() {
  const { slug } = useParams();
  const d = docs[slug];
  if (!d) return <NotFound />;
  return (
    <article className="mx-auto max-w-3xl px-5 py-20 md:py-28">
      <p className="eyebrow text-bronze">Client care</p>
      <h1 className="mt-4 font-display text-5xl md:text-6xl">{d.title}</h1>
      <div className="mt-12 space-y-10">
        {d.body.map(([h, t]) => (
          <section key={h}><h2 className="font-display text-2xl">{h}</h2><p className="mt-3 text-lg leading-relaxed text-ash">{t}</p></section>
        ))}
      </div>
      <p className="mt-14 text-sm text-ash">This is a summary and will be completed with your final legal wording.</p>
    </article>
  );
}
