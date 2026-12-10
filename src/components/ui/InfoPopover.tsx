"use client";

/**
 * ============================================================================
 * COMPONENTE REUTILIZÁVEL DE REVELAÇÃO PROGRESSIVA (InfoPopover)
 * Referência Pedagógica: Receitas 14 (Props) e 18 (Client Component + useState)
 * ============================================================================
 * Exibe explicações, ementas, bios e critérios sob demanda (hover, focus ou
 * clique no botão `(i)`), mantendo as telas minimalistas e acessíveis (WCAG 2.2:
 * `role="dialog"`, `aria-expanded`, `aria-controls` e fechamento por `Esc`).
 */

import { useEffect, useId, useRef, useState } from "react";
import { Info } from "lucide-react";

interface InfoPopoverProps {
  label: string;
  title?: string;
  children: React.ReactNode;
  align?: "left" | "right" | "center";
  triggerIcon?: React.ReactNode;
  triggerText?: string;
  compact?: boolean;
  className?: string;
}

export default function InfoPopover({
  label,
  title,
  children,
  align = "right",
  triggerIcon,
  triggerText,
  compact = false,
  className = "",
}: InfoPopoverProps) {
  const [hoverOpen, setHoverOpen] = useState(false);
  const [pinnedOpen, setPinnedOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const popoverId = useId();

  const isOpen = hoverOpen || pinnedOpen;

  const clearCloseTimer = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMouseEnter = () => {
    clearCloseTimer();
    setHoverOpen(true);
  };

  const handleMouseLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setHoverOpen(false);
    }, 130);
  };

  useEffect(() => {
    return () => clearCloseTimer();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setHoverOpen(false);
        setPinnedOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        setHoverOpen(false);
        setPinnedOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const alignmentClass =
    align === "left"
      ? "left-0"
      : align === "center"
      ? "left-1/2 -translate-x-1/2"
      : "right-0";

  return (
    <div
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative inline-flex items-center ${className}`}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={label}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        aria-haspopup="dialog"
        onClick={(e) => {
          e.stopPropagation();
          setPinnedOpen((prev) => !prev);
          setHoverOpen(false);
        }}
        onFocus={handleMouseEnter}
        onBlur={(e) => {
          if (
            containerRef.current &&
            !containerRef.current.contains(e.relatedTarget as Node)
          ) {
            setHoverOpen(false);
            setPinnedOpen(false);
          }
        }}
        className={`inline-flex items-center justify-center gap-1.5 rounded-full border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
          triggerText
            ? "min-h-[36px] px-3 py-1 text-xs font-medium"
            : compact
            ? "min-h-[36px] min-w-[36px]"
            : "min-h-[44px] min-w-[44px]"
        } ${
          isOpen
            ? "bg-brand-soft border-brand-border text-brand-ink"
            : "bg-surface/85 border-edge text-ink-secondary hover:text-brand-ink hover:bg-brand-soft/60 hover:border-brand-border"
        }`}
      >
        {triggerIcon ?? <Info className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
        {triggerText && <span>{triggerText}</span>}
      </button>

      {isOpen && (
        <div
          id={popoverId}
          role="dialog"
          aria-label={title || label}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={`absolute top-full mt-2 z-50 w-72 max-w-[85vw] ${alignmentClass} surface-glass-strong bg-surface/95 rounded-2xl p-3.5 shadow-calm-lg text-xs text-ink-secondary leading-relaxed animate-fade-slide`}
        >
          {title && (
            <p className="font-display font-bold text-ink text-xs mb-1">
              {title}
            </p>
          )}
          <div>{children}</div>
        </div>
      )}
    </div>
  );
}
