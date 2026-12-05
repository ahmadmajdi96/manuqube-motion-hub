import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { Command, LogOut, Moon, Sun } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import logo from "@/assets/manuqube_logo.png.asset.json";
import { ParticleField } from "@/components/entry/ParticleField";
import { BootSequence } from "@/components/entry/BootSequence";
import { CopilotStage, CrewStage, EdgesStage, products } from "@/components/entry/ProductStages";
import { LaunchPanel } from "@/components/entry/LaunchPanel";
import { CommandPalette } from "@/components/entry/CommandPalette";
import type { ProductId } from "@/components/entry/data";

export const Route = createFileRoute("/_authenticated/")({
  head: () => ({
    meta: [
      { title: "ManuQube — Enter the platform" },
      { name: "description", content: "Enter ManuQube Crew, Edges and Copilot." },
      { property: "og:title", content: "ManuQube — Enter the platform" },
      { property: "og:description", content: "Launch Crew modules, production-floor Edge applications and ManuQube Copilot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ticker = ["MES · 312 work orders running", "QMS · first-pass yield 98.4%", "EMS · 4.1 MWh today", "WMS · 1,208 pallets tracked", "EDGES · 48/48 nodes online", "APS · plan v42 published", "COPILOT · 17 insights ready"];

function Clock() {
  const [t, setT] = useState<string>("");
  useEffect(() => { const f = () => setT(new Date().toLocaleTimeString([], { hour12: false })); f(); const i = setInterval(f, 1000); return () => clearInterval(i); }, []);
  return <span className="tabular-nums">{t}</span>;
}

function Index() {
  const navigate = useNavigate();
  const { queryClient } = Route.useRouteContext();
  const [booted, setBooted] = useState(false);
  const [product, setProduct] = useState<ProductId>("crew");
  const [palette, setPalette] = useState(false);
  const [crewIndex, setCrewIndex] = useState(0);
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(localStorage.getItem("mq-theme") === "light"); }, []);
  useEffect(() => { document.documentElement.classList.toggle("light", light); localStorage.setItem("mq-theme", light ? "light" : "dark"); }, [light]);
  const done = useCallback(() => setBooted(true), []);
  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    await navigate({ to: "/auth", replace: true });
  };
  const mx = useMotionValue(0), my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 }), sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotY = useTransform(sx, [-1, 1], [-8, 8]), rotX = useTransform(sy, [-1, 1], [6, -6]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); setPalette((v) => !v); } };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background text-foreground"
      onPointerMove={(e) => { mx.set((e.clientX / window.innerWidth) * 2 - 1); my.set((e.clientY / window.innerHeight) * 2 - 1); }}>
      <AnimatePresence>{!booted && <BootSequence onDone={done} />}</AnimatePresence>

      {/* atmosphere */}
      <ParticleField />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[50rem] w-[70rem] -translate-x-1/2 rounded-full opacity-60" style={{ background: "radial-gradient(ellipse, color-mix(in oklab, var(--ember) 28%, transparent), transparent 60%)" }} />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.06] mix-blend-overlay" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[96rem] flex-col px-6 lg:px-12">
        {/* top bar */}
        <header className="flex items-center justify-between py-5">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-9 w-9" />
            <span className="font-display text-lg font-extrabold tracking-tight">MANUQUBE</span>
          </div>
          <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground">
            <span className="hidden items-center gap-2 sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />All systems nominal</span>
            <span className="hidden md:inline"><Clock /></span>
            <button onClick={signOut} className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 hover:border-ember hover:text-foreground"><LogOut className="h-3 w-3" />Sign out</button>
            <button onClick={() => setLight((v) => !v)} aria-label={light ? "Switch to dark mode" : "Switch to light mode"} className="grid h-8 w-8 place-items-center rounded-lg border border-border hover:border-ember hover:text-foreground">
              {light ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </button>
            <button onClick={() => setPalette(true)} className="flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 hover:border-ember hover:text-foreground">
              <Command className="h-3 w-3" />K<span className="hidden sm:inline">· Jump</span>
            </button>
          </div>
        </header>

        {/* hero */}
        <section className="grid flex-1 items-center gap-10 py-8 xl:grid-cols-[minmax(0,1fr)_26rem] xl:gap-16">
          <div>
            <motion.div initial={{ opacity: 0 }} animate={booted ? { opacity: 1 } : {}} transition={{ delay: 0.2 }}
              className="font-mono text-xs uppercase tracking-[0.4em] text-ember">Manufacturing operating platform</motion.div>
            <h1 className="mt-4 font-display text-6xl font-bold leading-[0.92] tracking-tight md:text-8xl">
              {["One plant.", "One mind."].map((w, i) => (
                <span key={w} className="block overflow-hidden">
                  <motion.span className={`block ${i === 1 ? "text-ember-gradient" : ""}`}
                    initial={{ y: "110%" }} animate={booted ? { y: 0 } : {}} transition={{ delay: 0.3 + i * 0.15, duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span>
                </span>
              ))}
            </h1>

            {/* product selector */}
            <div className="mt-12 grid grid-cols-3 gap-4" role="tablist" aria-label="Products">
              {products.map((p, i) => {
                const on = product === p.id;
                return (
                  <motion.button key={p.id} role="tab" aria-selected={on} onClick={() => setProduct(p.id)}
                    initial={{ opacity: 0, y: 30 }} animate={booted ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 + i * 0.1 }}
                    style={on ? { rotateX: rotX, rotateY: rotY, transformPerspective: 800 } : {}}
                    className={`relative overflow-hidden rounded-xl border p-4 text-left transition-colors ${on ? "border-ember bg-accent/70" : "border-border bg-card/40 hover:border-ember/50"}`}>
                    {on && <motion.div layoutId="prod-glow" className="absolute inset-0 -z-10" style={{ background: "radial-gradient(circle at 30% 0%, color-mix(in oklab, var(--ember) 30%, transparent), transparent 70%)" }} />}
                    <div className="flex items-center justify-between">
                      <p.icon className={`h-5 w-5 ${on ? "text-ember" : "text-muted-foreground"}`} />
                      <span className="font-mono text-xs text-muted-foreground">{p.stat}</span>
                    </div>
                    <div className="mt-4 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">ManuQube</div>
                    <div className="font-display text-xl font-bold md:text-2xl">{p.name}</div>
                    <div className="mt-1 hidden text-xs text-muted-foreground sm:block">{p.tag}</div>
                  </motion.button>
                );
              })}
            </div>

            {/* stage */}
            <AnimatePresence mode="wait">
              <motion.div key={product} className="mt-8"
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -10, filter: "blur(8px)" }} transition={{ duration: 0.4 }}>
                <p className="mb-4 max-w-xl text-sm text-muted-foreground">{products.find((p) => p.id === product)!.blurb}</p>
                {product === "crew" && <CrewStage active={crewIndex} onSelect={setCrewIndex} />}
                {product === "edges" && <EdgesStage />}
                {product === "copilot" && <CopilotStage />}
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={booted ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.9, duration: 0.8 }} className="relative">
            <div className="pointer-events-none absolute -inset-16 -z-10 grid place-items-center opacity-40">
              <div className="h-full w-full animate-orbit rounded-full border border-dashed border-ember/30" />
              <div className="absolute inset-12 animate-orbit-rev rounded-full border border-border" />
            </div>
            <LaunchPanel product={product} crewIndex={crewIndex} />
          </motion.div>
        </section>

        {/* ticker */}
        <footer className="relative -mx-6 overflow-hidden border-t border-border py-3 font-mono text-xs text-muted-foreground">
          <div className="flex w-max animate-ticker gap-12 whitespace-nowrap">
            {[...ticker, ...ticker].map((t, i) => <span key={i}><span className="text-ember">◆</span> {t}</span>)}
          </div>
        </footer>
      </div>

      <CommandPalette open={palette} onClose={() => setPalette(false)} onPick={setProduct} />
    </div>
  );
}
