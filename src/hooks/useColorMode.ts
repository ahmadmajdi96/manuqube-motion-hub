import { useCallback, useEffect, useState } from "react";

export type ColorMode = "light" | "dark";

function applyColorMode(mode: ColorMode) {
  document.documentElement.classList.toggle("light", mode === "light");
}

/** Restores the saved mode on every page; only an explicit choice changes storage. */
export function useColorMode() {
  const [mode, setMode] = useState<ColorMode>("dark");

  useEffect(() => {
    const savedMode: ColorMode = localStorage.getItem("mq-theme") === "light" ? "light" : "dark";
    setMode(savedMode);
    applyColorMode(savedMode);
  }, []);

  const toggleColorMode = useCallback(() => {
    setMode((currentMode) => {
      const nextMode = currentMode === "light" ? "dark" : "light";
      applyColorMode(nextMode);
      localStorage.setItem("mq-theme", nextMode);
      return nextMode;
    });
  }, []);

  return { light: mode === "light", toggleColorMode };
}
