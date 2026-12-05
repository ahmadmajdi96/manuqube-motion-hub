import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { crewModules, type ProductId } from "./data";

type Item = { label: string; hint: string; product: ProductId };
const items: Item[] = [
  { label: "Open Crew", hint: "9 modules", product: "crew" },
  { label: "Open Edges", hint: "Shop floor", product: "edges" },
  { label: "Ask Copilot", hint: "AI", product: "copilot" },
  ...crewModules.map((m) => ({ label: `${m.code} — ${m.name}`, hint: m.persona, product: "crew" as const })),
];

export function CommandPalette({ open, onClose, onPick }: { open: boolean; onClose: () => void; onPick: (p: ProductId) => void }) {
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  const list = items.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { setI(0); }, [q]);
  useEffect(() => { if (!open) setQ(""); }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-40 flex items-start justify-center bg-background/70 pt-[18vh] backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div role="dialog" aria-label="Command palette" onClick={(e) => e.stopPropagation()}
            initial={{ y: -20, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: -10, scale: 0.98 }}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-popover shadow-2xl">
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search className="h-4 w-4 text-muted-foreground" />
              <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Jump to a product or module…" aria-label="Search"
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") setI((v) => Math.min(v + 1, list.length - 1));
                  if (e.key === "ArrowUp") setI((v) => Math.max(v - 1, 0));
                  if (e.key === "Enter" && list[i]) { onPick(list[i].product); onClose(); }
                  if (e.key === "Escape") onClose();
                }}
                className="flex-1 bg-transparent py-4 text-sm outline-hidden" />
              <kbd className="font-mono text-[10px] text-muted-foreground">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-auto p-2">
              {list.map((x, k) => (
                <li key={x.label}>
                  <button onMouseEnter={() => setI(k)} onClick={() => { onPick(x.product); onClose(); }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm ${k === i ? "bg-accent text-foreground" : "text-muted-foreground"}`}>
                    <span>{x.label}</span><span className="font-mono text-[10px]">{x.hint}</span>
                  </button>
                </li>
              ))}
              {list.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted-foreground">No matches</li>}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
