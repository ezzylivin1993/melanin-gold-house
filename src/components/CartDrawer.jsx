import { useEffect, useRef } from "react";
import { Link } from "react-router";
import Close from "icon:x";
import Plus from "icon:plus";
import Minus from "icon:minus";
import { useCart } from "../lib/cart";
import { money, LEAD_TIME, shipWindow } from "../data/shop";

export default function CartDrawer() {
  const { items, subtotal, open, setOpen, setQty, remove } = useCart();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref} className="drawer" aria-labelledby="bag-title"
      onClose={() => setOpen(false)}
      onClick={(e) => { if (e.target === ref.current) setOpen(false); }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-stone px-6 py-5">
          <h2 id="bag-title" className="font-display text-2xl">Your Bag</h2>
          <button type="button" onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Close bag">
            <Close className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-display text-3xl">Your bag is empty.</p>
            <p className="mt-3 text-ash">Begin with a piece that feels like you.</p>
            <Link to="/shop" onClick={() => setOpen(false)} className="btn btn-dark mt-8">Shop the Collection</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-stone overflow-y-auto px-6">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 py-6">
                  <img src={i.image} alt="" className="h-24 w-24 shrink-0 bg-stone object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg leading-snug">{i.name}</p>
                    <p className="mt-1 text-sm text-ash">
                      {i.metal}{i.stone ? ` · ${i.stone}` : ""}{i.length ? ` · ${i.length}` : ""}
                    </p>
                    {i.gift && <p className="mt-1 text-sm italic text-ash">Gift note: “{i.gift}”</p>}
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-[#8d8a84]">
                        <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label={`Decrease quantity of ${i.name}`} onClick={() => setQty(i.key, i.qty - 1)}>
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center" aria-live="polite">{i.qty}</span>
                        <button type="button" className="flex h-11 w-11 items-center justify-center" aria-label={`Increase quantity of ${i.name}`} onClick={() => setQty(i.key, i.qty + 1)}>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <p>{money(i.price * i.qty)}</p>
                    </div>
                    <button type="button" onClick={() => remove(i.key)} className="eyebrow link-line mt-3 !text-[0.65rem] text-ash">
                      Remove<span className="sr-only"> {i.name}</span>
                    </button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-stone bg-stone/40 px-6 py-6">
              <p className="mb-5 text-sm leading-relaxed text-ash">
                <strong className="font-medium text-obsidian">Made to order.</strong> Each piece is crafted for you in Philadelphia and ships in approximately {LEAD_TIME} (order today, ships {shipWindow()}).
              </p>
              <div className="flex items-baseline justify-between">
                <span className="eyebrow">Subtotal</span>
                <span className="font-display text-2xl">{money(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-ash">Insured delivery included. Taxes calculated at checkout.</p>
              <Link to="/checkout" onClick={() => setOpen(false)} className="btn btn-dark mt-5 w-full">Proceed to Checkout</Link>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
