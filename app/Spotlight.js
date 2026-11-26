"use client";

import { useEffect } from "react";

// Reveals a brighter blue grid under the cursor.
export default function Spotlight() {
  useEffect(() => {
    const root = document.documentElement;
    const move = (e) => {
      root.style.setProperty("--mx", `${e.clientX}px`);
      root.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return <div className="grid-glow" aria-hidden="true" />;
}