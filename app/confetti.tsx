"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confetti() {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [active, setActive] = useState(
    () =>
      typeof window === "undefined" ||
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    const timeout = window.setTimeout(() => setActive(false), 6000);

    return () => {
      window.removeEventListener("resize", updateSize);
      window.clearTimeout(timeout);
    };
  }, []);

  if (!active || size.width === 0) {
    return null;
  }

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={size.width < 680 ? 120 : 300}
      recycle={false}
      gravity={0.12}
      aria-hidden="true"
    />
  );
}
