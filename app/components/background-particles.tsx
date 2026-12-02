"use client";

import { useEffect, useState } from "react";
import Particles from "./particles";

export default function BackgroundParticles() {
  const [particleCount, setParticleCount] = useState(800);

  useEffect(() => {
    const updateParticles = () => {
      if (window.innerWidth < 768) {
        setParticleCount(800);
      } else {
        setParticleCount(2000);
      }
    };

    updateParticles();
    window.addEventListener("resize", updateParticles);
    return () => window.removeEventListener("resize", updateParticles);
  }, []);

  return (
    <Particles
      className="fixed inset-0 -z-10 animate-fade-in pointer-events-none"
      quantity={particleCount}
    />
  );
}
