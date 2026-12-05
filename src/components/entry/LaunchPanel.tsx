import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowRight, Factory, Loader2, Rocket } from "lucide-react";
import { copilotUrl, crewModules, edgesUrl, moduleUrl, plants, type ProductId } from "./data";
import { supabase } from "@/integrations/supabase/client";

const names: Record<ProductId, string> = { crew: "Crew", edges: "Edges", copilot: "Copilot" };

/** Post-login launcher: shows the signed-in user, lets them pick a plant and launch the selected product. */
export function LaunchPanel({ product, crewIndex }: { product: ProductId; crewIndex: number }) {
  const [plant, setPlant] = useState(plants[0]!);
  const [displayName, setDisplayName] = useState("Operator");
  const [launching, setLaunching] = useState(false);

  useEffect(() => {
    const savedPlant = sessionStorage.getItem("mq-plant");
    if (savedPlant && plants.includes(savedPlant)) setPlant(savedPlant);

    void supabase.auth.getUser().then(async ({ data }) => {
      if (!data.user) return;
      const { data: profile } = await supabase
        .from("profiles")
        .select("display_name")
        .eq("id", data.user.id)
        .single();
      if (profile?.display_name) setDisplayName(profile.display_name);
    });
  }, []);
  const mod = crewModules[crewIndex]!;
  const label = product === "crew" ? mod.code : names[product];
  const url = product === "crew" ? moduleUrl(mod.code) : product === "edges" ? edgesUrl : copilotUrl();
  const launch = () => { setLaunching(true); setTimeout(() => { window.location.href = url; }, 700); };
  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 overflow-hidden"><div className="absolute inset-y-0 w-1/3 animate-sweep bg-linear-to-r from-transparent via-ember/10 to-transparent" /></div>
      <div className="relative">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">{displayName.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>
          <div className="min-w-0">
            <div className="text-xs text-muted-foreground">Welcome back</div>
            <div className="truncate font-display text-lg font-semibold">{displayName}</div>
          </div>
          <span className="ml-auto flex items-center gap-1 font-mono text-[10px] text-signal"><span className="h-1.5 w-1.5 rounded-full bg-signal" />Signed in</span>
        </div>
        <label className="mt-6 block">
          <span className="mb-1.5 flex items-center gap-1 text-xs text-muted-foreground"><Factory className="h-3 w-3" />Plant</span>
          <select value={plant} onChange={(e) => setPlant(e.target.value)} className="w-full rounded-lg border border-input bg-background/60 px-3 py-3 text-sm outline-hidden focus:border-ember">
            {plants.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        <div className="mt-5 grid grid-cols-3 gap-2 text-center">
          {[["312", "Work orders"], ["98.4%", "Yield"], ["48/48", "Edges"]].map(([v, l]) => (
            <div key={l} className="rounded-lg bg-background/50 py-3">
              <div className="font-display text-lg font-semibold tabular-nums">{v}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <button onClick={launch} disabled={launching}
          className="group mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--ember)] transition-transform hover:scale-[1.01] disabled:opacity-80">
          <AnimatePresence mode="wait">
            {launching ? (
              <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Launching {label}</motion.span>
            ) : (
              <motion.span key="i" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2"><Rocket className="h-4 w-4" />Launch {label}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></motion.span>
            )}
          </AnimatePresence>
        </button>
        <p className="mt-3 truncate text-center font-mono text-xs text-muted-foreground">{url.replace("https://", "")}</p>
      </div>
    </div>
  );
}
