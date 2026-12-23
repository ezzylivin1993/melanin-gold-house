import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productBySlug } from "../data/shop";
import { readJson, writeJson } from "./storage";

const Ctx = createContext(null);
const KEY = "mgh-saved-v1";
const clean = (v) => (Array.isArray(v) ? v.filter((s) => typeof s === "string" && productBySlug(s)) : []);

export function WishlistProvider({ children }) {
  const [slugs, setSlugs] = useState(() => clean(readJson(KEY, [])));
  useEffect(() => { writeJson(KEY, slugs); }, [slugs]);

  const toggle = useCallback((slug) => {
    setSlugs((s) => (s.includes(slug) ? s.filter((x) => x !== slug) : [slug, ...s]));
  }, []);

  const value = useMemo(() => ({ slugs, has: (s) => slugs.includes(s), toggle }), [slugs, toggle]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useWishlist = () => useContext(Ctx);
