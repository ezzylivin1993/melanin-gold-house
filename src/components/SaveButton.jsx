import Heart from "icon:heart";
import { useWishlist } from "../lib/wishlist";

export default function SaveButton({ slug, name, className = "", withLabel = false }) {
  const { has, toggle } = useWishlist();
  const on = has(slug);
  return (
    <button
      type="button" onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggle(slug); }}
      aria-pressed={on} aria-label={on ? `Remove ${name} from saved pieces` : `Save ${name}`}
      className={`flex items-center justify-center gap-2 transition-colors ${withLabel ? "min-h-12 border border-obsidian/40 px-5 hover:border-obsidian" : "h-11 w-11 bg-alabaster/90 hover:bg-alabaster"} ${className}`}
    >
      <Heart className={`h-5 w-5 ${on ? "fill-current text-bronze" : ""}`} aria-hidden="true" />
      {withLabel && <span className="eyebrow !text-[0.68rem]">{on ? "Saved" : "Save"}</span>}
    </button>
  );
}
