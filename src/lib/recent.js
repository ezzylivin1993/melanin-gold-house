import { useEffect, useState } from "react";
import { readJson, writeJson } from "./storage";

const KEY = "mgh-recent-v1";

export function useRecentlyViewed(slug) {
  const [list, setList] = useState(() => readJson(KEY, []).filter((s) => s !== slug));
  useEffect(() => {
    const prev = readJson(KEY, []).filter((s) => typeof s === "string");
    setList(prev.filter((s) => s !== slug));
    writeJson(KEY, [slug, ...prev.filter((s) => s !== slug)].slice(0, 8));
  }, [slug]);
  return list;
}
