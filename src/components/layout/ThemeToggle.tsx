"use client";

/**
 * ============================================================================
 * ALTERNADOR DE TEMA CLARO NÉVOA / ESCURO ARDÓSIA (ThemeToggle)
 * Referência Pedagógica: Receitas 14 (Componentes) e 18 (Client + useState)
 * ============================================================================
 * Alterna a classe `.dark` no elemento `<html>` e persiste a preferência em
 * `localStorage("skillswap-theme")`. O estado `mounted` evita mismatch de
 * hidratação entre o HTML renderizado no servidor e o estado do navegador.
 */

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("skillswap-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignora erro de storage em modos privados restritos
    }
  };

  const label = isDark
    ? "Alternar para tema claro névoa"
    : "Alternar para tema escuro ardósia";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={mounted ? isDark : false}
      title={label}
      className={`inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full border border-edge bg-surface/85 text-ink-secondary hover:text-ink hover:bg-surface-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand transition-colors duration-200 ${className}`}
    >
      {mounted && isDark ? (
        <Sun className="w-4 h-4 text-amber-vivid" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4 text-brand-ink" aria-hidden="true" />
      )}
    </button>
  );
}
