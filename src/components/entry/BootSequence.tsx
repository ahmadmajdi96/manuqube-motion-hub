import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import logo from "@/assets/manuqube_logo.png.asset.json";

const lines = [
  "initializing manuqube kernel",
  "linking 9 crew personas",
  "handshaking 48 edge nodes",
  "waking copilot",
  "plant twin synchronized",
];

/** Cinematic ignition intro shown once before the entry screen. */
export function BootSequence({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (step >= lines.length) { const t = setTimeout(onDone, 700); return () => clearTimeout(t); }
    const t = setTimeout(() => setStep((s) => s + 1), 380);
    return () => clearTimeout(t);
  }, [step, onDone]);
  const pct = Math.round((step / lines.length) * 100);
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
      transition={{ duration: 0.8, ease: [0.7, 0, 0.2, 1] }}
    >
      <div className="absolute inset-0 scanlines opacity-60" />
      <motion.div
        className="absolute h-[40rem] w-[40rem] rounded-full"
        style={{ background: "radial-gradient(circle, color-mix(in oklab, var(--ember) 35%, transparent), transparent 60%)" }}
        animate={{ scale: [0.6, 1.1, 1], opacity: [0, 1, 0.7] }}
        transition={{ duration: 2 }}
      />
      <motion.img
        src={logo.url} alt="ManuQube" className="relative w-36"
        initial={{ opacity: 0, scale: 0.4, rotate: -20, filter: "blur(20px)" }}
        animate={{ opacity: 1, scale: 1, rotate: 0, filter: "blur(0px)" }}
        transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
      />
      <div className="relative mt-10 w-80 font-mono text-xs text-muted-foreground">
        {lines.slice(0, step).map((l) => (
          <motion.div key={l} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} className="flex justify-between">
            <span>› {l}</span><span className="text-signal">ok</span>
          </motion.div>
        ))}
        <div className="mt-4 h-px w-full bg-border">
          <motion.div className="h-px bg-ember" animate={{ width: `${pct}%` }} />
        </div>
        <div className="mt-2 text-right text-ember">{pct}%</div>
      </div>
      <button onClick={onDone} className="absolute bottom-8 right-8 font-mono text-xs text-muted-foreground hover:text-foreground">
        Skip intro
      </button>
    </motion.div>
  );
}
