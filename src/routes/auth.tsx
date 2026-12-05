import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Bot, Cpu, Moon, Radio, Sun } from "lucide-react";
import logo from "@/assets/manuqube_logo.png.asset.json";
import { ParticleField } from "@/components/entry/ParticleField";
import { LoginPanel } from "@/components/auth/LoginPanel";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Sign in — ManuQube" },
      { name: "description", content: "Sign in to enter the ManuQube manufacturing operating platform." },
      { property: "og:title", content: "Sign in — ManuQube" },
      { property: "og:description", content: "Secure access to ManuQube Crew, Edges and Copilot." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

const capabilities = [
  { icon: Cpu, name: "Crew", detail: "Nine modules. Nine personas." },
  { icon: Radio, name: "Edges", detail: "Your production floor, live." },
  { icon: Bot, name: "Copilot", detail: "One intelligence across it all." },
];

function AuthPage() {
  const navigate = useNavigate();
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(localStorage.getItem("mq-theme") === "light");
    void supabase.auth.getUser().then(({ data }) => {
      if (data.user) void navigate({ to: "/", replace: true });
    });
  }, [navigate]);

  useEffect(() => {
    document.documentElement.classList.toggle("light", light);
    localStorage.setItem("mq-theme", light ? "light" : "dark");
  }, [light]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <ParticleField />
      <div className="pointer-events-none absolute -top-48 left-1/4 h-[55rem] w-[70rem] rounded-full opacity-60" style={{ background: "radial-gradient(ellipse, color-mix(in oklab, var(--ember) 26%, transparent), transparent 62%)" }} />
      <div className="pointer-events-none absolute inset-0 grain opacity-[0.06] mix-blend-overlay" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-[90rem] flex-col px-6 lg:px-12">
        <header className="flex items-center justify-between py-6">
          <div className="flex items-center gap-3">
            <img src={logo.url} alt="" className="h-10 w-10" />
            <span className="font-display text-lg font-extrabold tracking-tight">MANUQUBE</span>
          </div>
          <button onClick={() => setLight((value) => !value)} aria-label={light ? "Switch to dark mode" : "Switch to light mode"} className="grid h-9 w-9 place-items-center rounded-lg border border-border text-muted-foreground hover:border-ember hover:text-foreground">
            {light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </header>

        <section className="grid flex-1 items-center gap-16 py-12 lg:grid-cols-[minmax(0,1fr)_27rem] xl:gap-24">
          <div>
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="font-mono text-xs uppercase tracking-[0.4em] text-ember">Manufacturing operating platform</motion.p>
            <h1 className="mt-5 max-w-3xl font-display text-6xl font-bold leading-[0.94] tracking-tight md:text-8xl">
              <span className="block overflow-hidden"><motion.span className="block" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>Your plant.</motion.span></span>
              <span className="block overflow-hidden"><motion.span className="block text-ember-gradient" initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ delay: 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}>In motion.</motion.span></span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground">One secure entry into the systems that run, monitor and understand your entire operation.</motion.p>

            <div className="mt-12 grid max-w-2xl gap-3 sm:grid-cols-3">
              {capabilities.map((item, index) => (
                <motion.div key={item.name} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55 + index * 0.1 }} className="rounded-xl border border-border bg-card/40 p-4 backdrop-blur-sm">
                  <item.icon className="h-5 w-5 text-ember" />
                  <div className="mt-5 font-display text-xl font-bold">{item.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="relative">
            <div className="pointer-events-none absolute -inset-14 -z-10 grid place-items-center opacity-40">
              <div className="h-full w-full animate-orbit rounded-full border border-dashed border-ember/30" />
              <div className="absolute inset-12 animate-orbit-rev rounded-full border border-border" />
            </div>
            <LoginPanel />
          </motion.div>
        </section>

        <footer className="flex items-center justify-between border-t border-border py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>ManuQube · Secure platform access</span>
          <span className="hidden items-center gap-2 sm:flex"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" />Systems ready</span>
        </footer>
      </div>
    </main>
  );
}
