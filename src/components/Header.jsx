import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import Bag from "icon:shopping-bag";
import Menu from "icon:menu";
import Heart from "icon:heart";
import Close from "icon:x";
import { useCart } from "../lib/cart";
import { useWishlist } from "../lib/wishlist";
import { LEAD_TIME } from "../data/shop";

const links = [
  { to: "/shop", label: "Shop" },
  { to: "/our-craft", label: "Our Story" },
  { to: "/client-care", label: "Client Care" },
  { to: "/track", label: "Track Order" },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const { slugs } = useWishlist();
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenu(false), [pathname]);

  const cls = ({ isActive }) =>
    `eyebrow whitespace-nowrap py-2 transition-colors hover:text-bronze ${isActive ? "text-bronze underline decoration-gold decoration-1 underline-offset-[10px]" : ""}`;

  return (
    <>
      <div className="bg-obsidian text-center text-alabaster">
        <p className="eyebrow mx-auto max-w-7xl px-4 py-2.5 !text-[0.66rem] !tracking-[0.2em] sm:!tracking-[0.28em]">
          Made to order in Philadelphia · Ships in {LEAD_TIME} · Complimentary insured delivery
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-stone bg-alabaster/95 backdrop-blur">
        <div className="mx-auto grid h-20 max-w-7xl grid-cols-[1fr_auto_1fr] items-center px-5 md:px-10">
          <nav aria-label="Primary" className="hidden items-center gap-6 xl:gap-8 lg:flex">
            {links.slice(0, 2).map((l) => (
              <NavLink key={l.to} to={l.to} className={cls}>{l.label}</NavLink>
            ))}
          </nav>
          <button
            type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="mobile-menu"
            aria-label={menu ? "Close menu" : "Open menu"}
            className="-ml-2 flex h-11 items-center gap-2 px-2 lg:hidden"
          >
            {menu ? <Close className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            <span className="eyebrow hidden sm:inline">{menu ? "Close" : "Menu"}</span>
          </button>

          <Link to="/" className="justify-self-center text-center" aria-label="Minah’s Gold House, home">
            <span className="block whitespace-nowrap font-display text-[0.95rem] tracking-[0.1em] min-[420px]:text-lg min-[420px]:tracking-[0.16em] sm:text-2xl md:text-3xl md:tracking-[0.26em]">MINAH’S <span className="text-bronze">GOLD</span> HOUSE</span>
            <span className="eyebrow block !text-[0.55rem] !tracking-[0.5em] text-ash">Philadelphia</span>
          </Link>

          <div className="flex items-center justify-end gap-3 sm:gap-6">
            <nav aria-label="Secondary" className="hidden items-center gap-6 xl:gap-8 lg:flex">
              {links.slice(2).map((l) => (
                <NavLink key={l.to} to={l.to} className={cls}>{l.label}</NavLink>
              ))}
            </nav>
            <Link to="/saved" className="relative flex h-11 items-center gap-2 px-2" aria-label={`Saved pieces, ${slugs.length}`}>
              <Heart className={`h-5 w-5 ${slugs.length ? "fill-current text-bronze" : ""}`} aria-hidden="true" />
              {slugs.length > 0 && <span aria-hidden="true" className="text-[0.7rem]">{slugs.length}</span>}
            </Link>
            <button type="button" onClick={() => setOpen(true)} aria-label={`Open bag, ${count} ${count === 1 ? "item" : "items"}`} className="relative -mr-2 flex h-11 items-center gap-2 px-2">
              <Bag className="h-5 w-5" aria-hidden="true" />
              <span className="eyebrow hidden sm:inline">Bag</span>
              {count > 0 && (
                <span aria-hidden="true" className="flex h-5 min-w-5 items-center justify-center bg-obsidian px-1 text-[0.65rem] font-medium text-alabaster">{count}</span>
              )}
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-menu" aria-label="Mobile" className="border-t border-stone bg-alabaster px-5 pb-6 pt-2 lg:hidden">
            <ul>
              {[{ to: "/", label: "Home" }, ...links].map((l) => (
                <li key={l.to} className="border-b border-stone">
                  <NavLink to={l.to} end={l.to === "/"} className={({ isActive }) => `block py-4 font-display text-2xl ${isActive ? "text-bronze" : ""}`}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
