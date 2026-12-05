import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUp, Bot, Cpu, Radio } from "lucide-react";
import { copilotPrompts, crewModules, edgeStations, type ProductId } from "./data";

export function CrewStage() {
  const [active, setActive] = useState(0);
  const m = crewModules[active]!;
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,22rem)]">
      <div className="grid grid-cols-3 gap-2">
        {crewModules.map((mod, i) => (
          <motion.button
            key={mod.code}
            onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 20, rotateX: -40 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: i * 0.05, type: "spring", stiffness: 200, damping: 20 }}
            className={`group relative overflow-hidden rounded-lg border p-3 text-left transition-colors ${i === active ? "border-ember bg-accent" : "border-border bg-card/60 hover:border-ember/50"}`}
          >
            <div className="font-display text-xl font-bold tracking-tight">{mod.code}</div>
            <div className="truncate text-xs text-muted-foreground">{mod.persona} · {mod.role}</div>
            {i === active && <motion.div layoutId="crew-glow" className="absolute inset-x-0 bottom-0 h-0.5 bg-ember" />}
          </motion.button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={m.code} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
          className="relative overflow-hidden rounded-xl border border-border bg-card/70 p-5">
          <div className="flex items-center gap-4">
            <div className="relative grid h-16 w-16 shrink-0 place-items-center rounded-full border border-ember/60">
              <div className="absolute inset-1 animate-orbit rounded-full border border-dashed border-ember/40" />
              <span className="font-display text-2xl font-extrabold text-ember-gradient">{m.persona[0]}</span>
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-ember">Persona · {m.code}</div>
              <div className="font-display text-2xl font-bold">{m.persona}</div>
              <div className="text-sm text-muted-foreground">{m.role}</div>
            </div>
          </div>
          <div className="mt-4 text-sm font-semibold">{m.name}</div>
          <p className="mt-1 text-sm text-muted-foreground">{m.line}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function EdgesStage() {
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick((x) => x + 1), 1200); return () => clearInterval(t); }, []);
  return (
    <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
      {edgeStations.map((s, i) => {
        const oee = Math.max(50, Math.min(99, s.oee + Math.round(Math.sin(tick + i) * 3)));
        const warn = oee < 75;
        return (
          <motion.div key={s.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
            className="relative overflow-hidden rounded-lg border border-border bg-card/60 p-3">
            <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground">
              <span>{s.id}</span>
              <span className={`flex items-center gap-1 ${warn ? "text-ember" : "text-signal"}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${warn ? "bg-ember" : "bg-signal"} animate-pulse`} />{warn ? "WATCH" : "LIVE"}
              </span>
            </div>
            <div className="mt-2 truncate text-sm font-semibold">{s.name}</div>
            <div className="truncate text-xs text-muted-foreground">{s.kind}</div>
            <div className="mt-3 flex items-end justify-between">
              <span className="font-display text-2xl font-bold tabular-nums">{oee}<span className="text-sm text-muted-foreground">%</span></span>
              <svg viewBox="0 0 60 20" className="h-5 w-16">
                <polyline fill="none" stroke="var(--ember)" strokeWidth="1.5"
                  points={Array.from({ length: 10 }, (_, k) => `${k * 6.6},${10 + Math.sin(tick * 0.8 + k + i) * 7}`).join(" ")} />
              </svg>
            </div>
            <div className="mt-2 h-0.5 bg-border"><motion.div className={`h-full ${warn ? "bg-ember" : "bg-signal"}`} animate={{ width: `${oee}%` }} /></div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function CopilotStage() {
  const [q, setQ] = useState("");
  const [typed, setTyped] = useState("");
  const [answer, setAnswer] = useState<string | null>(null);
  const [pi, setPi] = useState(0);
  useEffect(() => {
    if (q) return;
    const target = copilotPrompts[pi]!;
    if (typed.length < target.length) { const t = setTimeout(() => setTyped(target.slice(0, typed.length + 1)), 35); return () => clearTimeout(t); }
    const t = setTimeout(() => { setTyped(""); setPi((p) => (p + 1) % copilotPrompts.length); }, 1800);
    return () => clearTimeout(t);
  }, [typed, pi, q]);
  const ask = (text: string) => {
    if (!text.trim()) return;
    setAnswer(`Queued for Copilot: “${text.trim()}”. Sign in to the platform and Copilot will answer with live data from Crew and Edges.`);
    setQ("");
  };
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3 rounded-xl border border-ember/40 bg-card/70 p-2 pl-4 shadow-[0_0_40px_-10px_var(--ember)]">
        <Bot className="h-5 w-5 shrink-0 text-ember" />
        <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask(q)}
          placeholder={typed + "▍"} aria-label="Ask Copilot"
          className="min-w-0 flex-1 bg-transparent py-2 text-sm outline-hidden placeholder:text-muted-foreground" />
        <button onClick={() => ask(q || copilotPrompts[pi]!)} aria-label="Send to Copilot"
          className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground transition-transform hover:scale-105">
          <ArrowUp className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {copilotPrompts.map((p) => (
          <button key={p} onClick={() => ask(p)} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:border-ember hover:text-foreground">{p}</button>
        ))}
      </div>
      <AnimatePresence>
        {answer && (
          <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-lg bg-accent/60 p-3 text-sm">{answer}</motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export const products: { id: ProductId; name: string; tag: string; blurb: string; icon: typeof Cpu; stat: string }[] = [
  { id: "crew", name: "Crew", tag: "9 modules · 9 personas", blurb: "The enterprise brain: assets, orders, planning, quality, warehouse and more, each run by its own persona.", icon: Cpu, stat: "09" },
  { id: "edges", name: "Edges", tag: "Shop-floor applications", blurb: "Edge apps on every machine, terminal and gate to manage and monitor operations as they happen.", icon: Radio, stat: "48" },
  { id: "copilot", name: "Copilot", tag: "AI command center", blurb: "One conversational layer across the whole system. Ask, plan and act in plain words.", icon: Bot, stat: "AI" },
];
