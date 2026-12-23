import { Link } from "react-router";
import Newsletter from "./Newsletter";
import { Instagram, Facebook, Pinterest, Youtube } from "./SocialIcons";

const social = [
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/" },
  { Icon: Facebook, label: "Facebook", href: "https://www.facebook.com/" },
  { Icon: Pinterest, label: "Pinterest", href: "https://www.pinterest.com/" },
  { Icon: Youtube, label: "YouTube", href: "https://www.youtube.com/" },
];

export default function Footer() {
  return (
    <footer className="on-dark bg-obsidian text-alabaster">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl tracking-[0.2em] sm:text-3xl">MELANIN <span className="text-gold">GOLD</span> HOUSE</p>
          <p className="eyebrow mt-1 !text-[0.6rem] !tracking-[0.5em] text-mist">Philadelphia, PA</p>
          <p className="mt-8 max-w-sm text-base leading-relaxed text-mist">
            Fine jewelry in solid 14k gold, set with laboratory-grown diamonds in the colors you choose. Made to order in Philadelphia, made to be worn every day.
          </p>
          <ul className="mt-8 flex gap-3">
            {social.map(({ Icon, label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" aria-label={label}
                   className="flex h-11 w-11 items-center justify-center border border-mist/40 transition-colors hover:border-gold hover:text-gold">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Shop">
          <h2 className="eyebrow !font-sans text-gold">Shop</h2>
          <ul className="mt-6 space-y-3 text-base text-mist">
            <li><Link className="hover:text-gold" to="/shop">All pieces</Link></li>
            <li><Link className="hover:text-gold" to="/saved">Saved pieces</Link></li>
            <li><Link className="hover:text-gold" to="/care">Care &amp; sizing</Link></li>
            <li><Link className="hover:text-gold" to="/shop?tier=Hero+Statement">Hero Statement</Link></li>
            <li><Link className="hover:text-gold" to="/shop?tier=Core+Signature">Core Signature</Link></li>
            <li><Link className="hover:text-gold" to="/shop?tier=Entry+Tier">Entry Tier</Link></li>
            <li><Link className="hover:text-gold" to="/our-craft">Our Story</Link></li>
            <li><Link className="hover:text-gold" to="/track">Track your order</Link></li>
          </ul>
        </nav>

        <nav aria-label="Policies">
          <h2 className="eyebrow !font-sans text-gold">Client Care</h2>
          <ul className="mt-6 space-y-3 text-base text-mist">
            <li><Link className="hover:text-gold" to="/client-care">FAQ &amp; contact</Link></li>
            <li><Link className="hover:text-gold" to="/policies/shipping">Shipping Policy</Link></li>
            <li><Link className="hover:text-gold" to="/policies/returns">Return Policy</Link></li>
            <li><Link className="hover:text-gold" to="/policies/privacy">Privacy Policy</Link></li>
            <li><Link className="hover:text-gold" to="/policies/terms">Terms of Service</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow !font-sans text-gold">Private releases</h2>
          <p className="mt-6 text-base text-mist">First access to new pieces and rare colors.</p>
          <div className="mt-5 text-alabaster [&_.field-label]:text-mist [&_.error-text]:text-[#ffb4b4]">
            <Newsletter dark />
          </div>
        </div>
      </div>
      <div className="border-t border-mist/20">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-mist md:flex-row md:justify-between md:px-10">
          <p>© {new Date().getFullYear()} Melanin Gold House · Philadelphia, PA. All rights reserved.</p>
          <p>Lab-grown diamonds are real diamonds, grown in a laboratory.</p>
        </div>
      </div>
    </footer>
  );
}
