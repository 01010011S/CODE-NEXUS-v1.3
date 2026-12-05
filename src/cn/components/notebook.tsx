// Reusable notebook decorations. All are decorative: aria-hidden and pointer-events: none.
import { useEffect, type ReactNode } from "react";
import { useLocation } from "@tanstack/react-router";

const pinColors = { blue: "#293FCB", yellow: "#E7C65A", red: "#D65454" } as const;

export function PushPin({ color = "blue", tilt = -12, className = "" }: { color?: keyof typeof pinColors; tilt?: number; className?: string }) {
  return <span aria-hidden className={`nb-pin ${className}`} style={{ ["--pin-color" as string]: pinColors[color], ["--pin-tilt" as string]: `${tilt}deg` }}><i /></span>;
}

export function PaperClip() {
  return <span aria-hidden className="nb-clip" />;
}

export function StickyNote({ children, tilt = -1.5 }: { children: ReactNode; tilt?: number }) {
  return <div className="nb-sticky" style={{ ["--tilt" as string]: `${tilt}deg` }}>{children}</div>;
}

export function SectionHeading({ number, label }: { number: string; label: string }) {
  return <div className="nb-section"><b>{number}</b> — {label}</div>;
}

export function NotebookCard({ children, pin, clip, fold, className = "" }: { children: ReactNode; pin?: keyof typeof pinColors; clip?: boolean; fold?: boolean; className?: string }) {
  return <div className={`card card-pad nb-pinned ${fold ? "nb-fold" : ""} ${className}`}>{pin && <PushPin color={pin} />}{clip && <PaperClip />}{children}</div>;
}

/** Graph-paper background that drifts slightly with the pointer via CSS variables (no React re-renders). */
export function NotebookBackground() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let frame = 0;
    const root = document.documentElement;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        const dx = (e.clientX / window.innerWidth - 0.5) * 14;
        const dy = (e.clientY / window.innerHeight - 0.5) * 14;
        root.style.setProperty("--grid-x", `${dx.toFixed(1)}px`);
        root.style.setProperty("--grid-y", `${dy.toFixed(1)}px`);
        const target = e.target instanceof Element ? e.target.closest("a,button,[role=button],select,input") : null;
        root.style.setProperty("--follow-scale", target ? "1.8" : "1");
        frame = 0;
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => { window.removeEventListener("pointermove", move); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return <><div aria-hidden className="nb-bg" /><div aria-hidden className="nb-spotlight" /></>;
}

/** Small glowing dot following the pointer; the system cursor stays visible. Hidden on touch via CSS. */
export function MouseFollower() {
  return <div aria-hidden className="nb-follower" />;
}

export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <div key={pathname} className="nb-page">{children}</div>;
}
