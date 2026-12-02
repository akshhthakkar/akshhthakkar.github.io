"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const BackgroundParticles = dynamic(() => import("./background-particles"), {
  ssr: false,
});
const CustomCursor = dynamic(() => import("./custom-cursor"), {
  ssr: false,
});

export default function ClientEffects() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setReady(true), { timeout: 600 });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setReady(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;

  return (
    <>
      <BackgroundParticles />
      <CustomCursor />
    </>
  );
}
