"use client";

import { useMemo } from "react";
import "./Rain.css";

interface Props {
  count?: number;
}

export default function Rain({ count = 120 }: Props) {
  const drops = useMemo(
    () =>
      Array.from({ length: count }).map(() => ({
        left: Math.random() * 100,
        duration: 0.5 + Math.random() * 1.2,
        delay: Math.random() * 3,
        opacity: 0.4 + Math.random() * 0.6,
      })),
    [count]
  );

  return (
    <div className="rain" aria-hidden="true">
      {drops.map((d, i) => (
        <span
          key={i}
          className="drop"
          style={{
            left: `${d.left}%`,
            animationDuration: `${d.duration}s`,
            animationDelay: `${d.delay}s`,
            opacity: d.opacity,
          }}
        />
      ))}
    </div>
  );
}
