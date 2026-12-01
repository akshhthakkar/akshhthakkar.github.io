"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

type CursorVariant = "default" | "pointer" | "text";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], .cursor-pointer, summary, label[for]';
const TEXT_INPUT_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.45 });

  useEffect(() => {
    const pointerQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      setEnabled(pointerQuery.matches && !motionQuery.matches);
    };

    updateEnabled();
    pointerQuery.addEventListener("change", updateEnabled);
    motionQuery.addEventListener("change", updateEnabled);

    return () => {
      pointerQuery.removeEventListener("change", updateEnabled);
      motionQuery.removeEventListener("change", updateEnabled);
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.body.classList.remove("custom-cursor-active");
      return;
    }

    document.body.classList.add("custom-cursor-active");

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
      if (e.pointerType !== "mouse") return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);
      updateVariant(e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") setPressed(true);
    };

    const handlePointerUp = () => setPressed(false);
    const handleHide = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown);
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
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled) return null;

  const isVisible = visible && variant !== "text";
  const ringScale = pressed ? 0.82 : variant === "pointer" ? 1.45 : 1;
  const dotScale = pressed ? 0.75 : variant === "pointer" ? 0.55 : 1;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing halo ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="fixed left-0 top-0 will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{
              opacity: isVisible ? 1 : 0,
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

      {/* Instant precision core dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        className="fixed left-0 top-0 mix-blend-difference will-change-transform"
      >
        <div className="-translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{
              opacity: isVisible ? 1 : 0,
              scale: dotScale,
            }}
            transition={{ duration: 0.12, ease: "easeOut" }}
            className="h-2 w-2 rounded-full bg-white"
          />
        </div>
      </motion.div>
    </div>
  );
}
