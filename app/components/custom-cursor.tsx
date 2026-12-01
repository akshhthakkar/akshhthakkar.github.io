"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";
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

  const rippleIdRef = useRef(0);
  const lastTrailRef = useRef({ x: 0, y: 0, time: 0 });
  const timeoutsRef = useRef<number[]>([]);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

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

    const spawnRipple = (x: number, y: number, kind: "tap" | "trail") => {
      const id = ++rippleIdRef.current;
      setRipples((prev) => [...prev.slice(-6), { id, x, y, kind }]);
      const duration = kind === "tap" ? 420 : 300;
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
        cursorX.set(e.clientX);
        cursorY.set(e.clientY);
        setVisible(true);
        updateVariant(e.target);
        return;
      }

      // Touch / stylus drag trail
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
      timeoutsRef.current.forEach((t) => window.clearTimeout(t));
      timeoutsRef.current = [];
    };
  }, [finePointer, reducedMotion, cursorX, cursorY]);

  if (reducedMotion) return null;

  const showMouseCursor = finePointer && visible && variant !== "text";
  const ringScale = pressed ? 0.82 : variant === "pointer" ? 1.45 : 1;
  const dotScale = pressed ? 0.75 : variant === "pointer" ? 0.55 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Desktop mouse cursor */}
      {finePointer && (
        <>
          <motion.div
            style={{ x: ringX, y: ringY }}
            className="fixed left-0 top-0 will-change-transform"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  opacity: showMouseCursor ? 1 : 0,
                  scale: ringScale,
                  borderColor:
                    variant === "pointer"
                      ? "rgba(244, 244, 245, 0.75)"
                      : "rgba(244, 244, 245, 0.32)",
                  backgroundColor:
                    variant === "pointer"
                      ? "rgba(255, 255, 255, 0.08)"
                      : "rgba(255, 255, 255, 0)",
                }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="h-8 w-8 rounded-full border backdrop-blur-[1px] shadow-[0_0_20px_rgba(255,255,255,0.08)]"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ x: cursorX, y: cursorY }}
            className="fixed left-0 top-0 mix-blend-difference will-change-transform"
          >
            <div className="-translate-x-1/2 -translate-y-1/2">
              <motion.div
                animate={{
                  opacity: showMouseCursor ? 1 : 0,
                  scale: dotScale,
                }}
                transition={{ duration: 0.12, ease: "easeOut" }}
                className="h-2 w-2 rounded-full bg-white"
              />
            </div>
          </motion.div>
        </>
      )}

      {/* Mobile & tablet touch tap ripples / swipe trails */}
      <AnimatePresence>
        {ripples.map((ripple) => (
          <div
            key={ripple.id}
            style={{ left: ripple.x, top: ripple.y }}
            className="fixed -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              initial={{
                opacity: ripple.kind === "tap" ? 0.65 : 0.35,
                scale: ripple.kind === "tap" ? 0.35 : 0.4,
              }}
              animate={{
                opacity: 0,
                scale: ripple.kind === "tap" ? 1.75 : 1.15,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: ripple.kind === "tap" ? 0.38 : 0.26,
                ease: "easeOut",
              }}
              className="will-change-transform"
            >
              <div
                className={
                  ripple.kind === "tap"
                    ? "h-9 w-9 rounded-full border border-zinc-100/60 bg-white/10 shadow-[0_0_16px_rgba(255,255,255,0.12)]"
                    : "h-6 w-6 rounded-full border border-zinc-200/35 bg-white/5"
                }
              />
            </motion.div>
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
