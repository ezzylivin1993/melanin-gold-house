// Lets source files write `import Heart from "icon:heart"` (a lucide-react icon, by its kebab-case name).
export default function iconPlugin() {
  return {
    name: "icon-imports",
    enforce: "pre",
    resolveId(id) { if (id.startsWith("icon:")) return "\0" + id; },
    load(id) {
      if (!id.startsWith("\0icon:")) return;
      const pascal = id.slice(6).split("-").map((s) => s[0].toUpperCase() + s.slice(1)).join("");
      return `export { ${pascal} as default } from "lucide-react";`;
    },
  };
}
