"use client";

import { useEffect, useRef, useState } from "react";

type CursorVariant = "default" | "pointer" | "text";

type TouchRipple = {
  id: number;
  x: number;
  y: number;
  kind: "tap" | "trail";
};

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .cursor-pointer, summary, label[for]';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const [finePointer, setFinePointer] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [ripples, setRipples] = useState<TouchRipple[]>([]);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const targetPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | null>(null);
  const rippleIdRef = useRef(0);
  const lastTrailRef = useRef({ x: 0, y: 0, time: 0 });
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreferences = () => {
      setFinePointer(pointerQuery.matches);
      setReducedMotion(motionQuery.matches);
    };

    updatePreferences();
    pointerQuery.addEventListener("change", updatePreferences);
    motionQuery.addEventListener("change", updatePreferences);

    return () => {
      pointerQuery.removeEventListener("change", updatePreferences);
      motionQuery.removeEventListener("change", updatePreferences);
    };
  }, []);

  useEffect(() => {
    const enableMouseCursor = finePointer && !reducedMotion;

    if (enableMouseCursor) {
      document.body.classList.add("custom-cursor-active");
    } else {
      document.body.classList.remove("custom-cursor-active");
      setVisible(false);
    }

    if (reducedMotion) {
      return () => {
        document.body.classList.remove("custom-cursor-active");
      };
    }

    const animateRing = () => {
      const dx = targetPos.current.x - ringPos.current.x;
      const dy = targetPos.current.y - ringPos.current.y;
      ringPos.current.x += dx * 0.22;
      ringPos.current.y += dy * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2) {
        rafRef.current = window.requestAnimationFrame(animateRing);
      } else {
        ringPos.current.x = targetPos.current.x;
        ringPos.current.y = targetPos.current.y;
        if (ringRef.current) {
          ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
        }
        rafRef.current = null;
      }
    };

    const ensureLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(animateRing);
      }
    };

    const spawnRipple = (x: number, y: number, kind: "tap" | "trail") => {
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-6), { id, x, y, kind }]);
      const duration = kind === "tap" ? 400 : 280;
      const timer = window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, duration);
      timeoutsRef.current.push(timer);
    };

    const updateVariant = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setVariant("default");
        return;
      }
      if (target.closest(TEXT_INPUT_SELECTOR)) {
        setVariant("text");
      } else if (target.closest(INTERACTIVE_SELECTOR)) {
        setVariant("pointer");
      } else {
        setVariant("default");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        if (!enableMouseCursor) return;
        targetPos.current.x = e.clientX;
        targetPos.current.y = e.clientY;
        if (dotRef.current) {
          dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        }
        if (ringPos.current.x < -50) {
          ringPos.current.x = e.clientX;
          ringPos.current.y = e.clientY;
        }
        ensureLoop();
        setVisible(true);
        updateVariant(e.target);
        return;
      }

      const now = performance.now();
      const dx = e.clientX - lastTrailRef.current.x;
      const dy = e.clientY - lastTrailRef.current.y;
      if (now - lastTrailRef.current.time > 55 && dx * dx + dy * dy > 324) {
        lastTrailRef.current = { x: e.clientX, y: e.clientY, time: now };
        spawnRipple(e.clientX, e.clientY, "trail");
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") {
        if (enableMouseCursor) setPressed(true);
        return;
      }
      lastTrailRef.current = {
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
      };
      spawnRipple(e.clientX, e.clientY, "tap");
    };

    const handlePointerUp = () => setPressed(false);
    const handleHide = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handleHide);
    document.documentElement.addEventListener("mouseleave", handleHide);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleHide);
      document.documentElement.removeEventListener("mouseleave", handleHide);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      timeoutsRef.current.forEach((t) => window.clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, [finePointer, reducedMotion]);

  if (reducedMotion) return null;

  const showMouseCursor = finePointer && visible && variant !== "text";
  const ringScale = pressed ? 0.82 : variant === "pointer" ? 1.45 : 1;
  const dotScale = pressed ? 0.75 : variant === "pointer" ? 0.55 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {finePointer && (
        <>
          <div
            ref={ringRef}
            className="fixed left-0 top-0 will-change-transform"
            style={{ transform: "translate3d(-100px, -100px, 0)" }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div
                className="h-8 w-8 rounded-full border backdrop-blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.08)] transition-[transform,opacity,border-color,background-color] duration-150 ease-out"
                style={{
                  opacity: showMouseCursor ? 1 : 0,
                  transform: `scale(${ringScale})`,
                  borderColor:
                    variant === "pointer"
                      ? "rgba(244, 244, 245, 0.75)"
                      : "rgba(244, 244, 245, 0.32)",
                  backgroundColor:
                    variant === "pointer"
                      ? "rgba(255, 255, 255, 0.08)"
                      : "rgba(255, 255, 255, 0)",
                }}
              />
            </div>
          </div>

          <div
            ref={dotRef}
            className="fixed left-0 top-0 mix-blend-difference will-change-transform"
            style={{ transform: "translate3d(-100px, -100px, 0)" }}
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <div
                className="h-2 w-2 rounded-full bg-white transition-[transform,opacity] duration-100 ease-out"
                style={{
                  opacity: showMouseCursor ? 1 : 0,
                  transform: `scale(${dotScale})`,
                }}
              />
            </div>
          </div>
        </>
      )}

      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          style={{ left: ripple.x, top: ripple.y }}
          className="fixed -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className={
              ripple.kind === "tap"
                ? "h-9 w-9 rounded-full border border-zinc-100/60 bg-white/10 shadow-[0_0_16px_rgba(255,255,255,0.12)] animate-touch-tap"
                : "h-6 w-6 rounded-full border border-zinc-200/35 bg-white/5 animate-touch-trail"
            }
          />
        </div>
      ))}
    </div>
  );
}
