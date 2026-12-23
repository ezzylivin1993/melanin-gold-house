import { useEffect } from "react";

const BASE = "Melanin Gold House";

// Sets the tab title and meta description for the current page.
export default function useTitle(title, description) {
  useEffect(() => {
    const prev = document.title;
    document.title = title ? `${title} — ${BASE}` : `${BASE} — Fine Gold Jewelry, Philadelphia`;
    const meta = document.querySelector('meta[name="description"]');
    const prevDesc = meta?.getAttribute("content");
    if (meta && description) meta.setAttribute("content", description);
    return () => {
      document.title = prev;
      if (meta && prevDesc != null) meta.setAttribute("content", prevDesc);
    };
  }, [title, description]);
}
