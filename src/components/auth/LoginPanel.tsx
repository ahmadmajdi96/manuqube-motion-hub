import { motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, Factory, Loader2, LockKeyhole, ShieldCheck } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { plants } from "@/components/entry/data";

/** The original ManuQube access console, now connected to real account sign-in. */
export function LoginPanel() {
  const navigate = useNavigate();
  const [plant, setPlant] = useState(plants[0]!);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter your work email.");
      return;
    }
    if (!password) {
      setError("Enter your password.");
      return;
    }

    setError("");
    setChecking(true);
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setChecking(false);

    if (signInError) {
      setError("The email or password is incorrect. Please try again.");
      return;
    }

    sessionStorage.setItem("mq-plant", plant);
    await navigate({ to: "/", replace: true });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card/70 p-7 backdrop-blur-xl">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-y-0 w-1/3 animate-sweep bg-linear-to-r from-transparent via-ember/10 to-transparent" />
      </div>
      <div className="relative">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          <span>Access console</span>
          <span className="flex items-center gap-1 text-signal"><ShieldCheck className="h-3 w-3" />Secure access</span>
        </div>
        <h2 className="mt-4 font-display text-3xl font-bold">Welcome <span className="text-ember-gradient">back.</span></h2>
        <p className="mt-2 text-sm text-muted-foreground">Sign in to enter your manufacturing platform.</p>

        <motion.form onSubmit={submit} className="mt-7 space-y-4" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <label className="block">
            <span className="mb-1.5 flex items-center gap-1 text-xs text-muted-foreground"><Factory className="h-3 w-3" />Plant</span>
            <select value={plant} onChange={(event) => setPlant(event.target.value)} className="w-full rounded-lg border border-input bg-background/60 px-3 py-3 text-sm outline-hidden focus:border-ember">
              {plants.map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted-foreground">Work email</span>
            <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@company.com" className="w-full rounded-lg border border-input bg-background/60 px-3 py-3 text-sm outline-hidden focus:border-ember" />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted-foreground">Password</span>
            <span className="relative block">
              <input type={showPassword ? "text" : "password"} autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Your password" className="w-full rounded-lg border border-input bg-background/60 px-3 py-3 pr-11 text-sm outline-hidden focus:border-ember" />
              <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted-foreground hover:text-foreground">
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </span>
          </label>
          {error && <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">{error}</p>}
          <button type="submit" disabled={checking} className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_40px_-10px_var(--ember)] transition-transform hover:scale-[1.01] disabled:opacity-70">
            {checking ? <><Loader2 className="h-4 w-4 animate-spin" />Verifying identity</> : <>Enter platform<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></>}
          </button>
        </motion.form>
        <div className="mt-5 flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground"><LockKeyhole className="h-3 w-3" />Authorized operators only</div>
      </div>
    </div>
  );
}
