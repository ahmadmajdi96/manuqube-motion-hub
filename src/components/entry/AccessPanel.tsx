import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, Check, Factory, KeyRound, Loader2, ShieldCheck } from "lucide-react";
import { plants, type ProductId } from "./data";

const names: Record<ProductId, string> = { crew: "Crew", edges: "Edges", copilot: "Copilot" };

/** Sign-in console: plant, product and credentials, ending in a launch animation. */
export function AccessPanel({ product }: { product: ProductId }) {
  const [plant, setPlant] = useState(plants[0]!);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [state, setState] = useState<"idle" | "checking" | "ready">("idle");
  const [err, setErr] = useState("");
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter your work email.");
    if (pw.length < 6) return setErr("Password needs at least 6 characters.");
    setErr(""); setState("checking");
    setTimeout(() => setState("ready"), 1600);
  };
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-6 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 overflow-hidden"><div className="absolute inset-y-0 w-1/3 animate-sweep bg-linear-to-r from-transparent via-ember/10 to-transparent" /></div>
      <div className="relative">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Access console</span><span className="flex items-center gap-1 text-signal"><ShieldCheck className="h-3 w-3" />TLS · SSO</span>
        </div>
        <h2 className="mt-3 font-display text-2xl font-bold">Enter <span className="text-ember-gradient">{names[product]}</span></h2>
        <AnimatePresence mode="wait">
          {state === "ready" ? (
            <motion.div key="ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-6 space-y-3 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-8 w-8" /></div>
              <p className="font-display text-lg font-bold">Launching {names[product]}</p>
              <p className="text-sm text-muted-foreground">{plant} · {email}</p>
              <button onClick={() => setState("idle")} className="text-xs text-muted-foreground underline">Switch account</button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={submit} className="mt-5 space-y-3" exit={{ opacity: 0 }}>
              <label className="block">
                <span className="mb-1 flex items-center gap-1 text-xs text-muted-foreground"><Factory className="h-3 w-3" />Plant</span>
                <select value={plant} onChange={(e) => setPlant(e.target.value)} className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-hidden focus:border-ember">
                  {plants.map((p) => <option key={p}>{p}</option>)}
                </select>
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">Work email</span>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-hidden focus:border-ember" />
              </label>
              <label className="block">
                <span className="mb-1 block text-xs text-muted-foreground">Password</span>
                <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••••" className="w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-hidden focus:border-ember" />
              </label>
              {err && <p role="alert" className="text-xs text-destructive">{err}</p>}
              <button type="submit" disabled={state === "checking"} className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--ember)] transition-transform hover:scale-[1.01] disabled:opacity-70">
                {state === "checking" ? <><Loader2 className="h-4 w-4 animate-spin" />Verifying identity</> : <>Enter platform<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
              </button>
              <div className="flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-border py-2.5 text-xs hover:border-ember"><KeyRound className="h-3.5 w-3.5" />Company SSO</button>
                <button type="button" className="rounded-lg border border-border py-2.5 text-xs hover:border-ember">Operator badge</button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
