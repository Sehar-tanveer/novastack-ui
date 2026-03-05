"use client";

import { motion } from "framer-motion";

export const CURSOR_ORB_SIZE = 220;
const HALF = CURSOR_ORB_SIZE / 2;
const TRAIL_ORB_SIZE = 140;
const TRAIL_HALF = TRAIL_ORB_SIZE / 2;

const tweenMain = { type: "tween" as const, duration: 0.45, ease: [0.25, 0.1, 0.25, 1] };
const tweenTrail = { type: "tween" as const, duration: 0.85, ease: [0.25, 0.1, 0.25, 1] };

type Props = {
  x: number;
  y: number;
  isVisible: boolean;
  className?: string;
};

export function CursorOrb({ x, y, isVisible, className = "" }: Props) {
  return (
    <>
      {/* Secondary trailing orb — smaller, more lag, lower opacity */}
      <motion.div
        className={`absolute left-0 top-0 rounded-full bg-violet-400/25 blur-[55px] pointer-events-none will-change-transform ${className}`}
        style={{
          width: TRAIL_ORB_SIZE,
          height: TRAIL_ORB_SIZE,
        }}
        aria-hidden
        animate={{
          x: x - TRAIL_HALF,
          y: y - TRAIL_HALF,
          opacity: isVisible ? 0.5 : 0,
          scale: isVisible ? 1 : 0.9,
        }}
        transition={{
          x: tweenTrail,
          y: tweenTrail,
          opacity: { duration: 0.4, ease: "easeOut" },
          scale: { duration: 0.4, ease: "easeOut" },
        }}
      />
      {/* Main orb with light noise overlay */}
      <motion.div
        className={`absolute left-0 top-0 rounded-full bg-primary/30 blur-[70px] pointer-events-none will-change-transform overflow-hidden ${className}`}
        style={{
          width: CURSOR_ORB_SIZE,
          height: CURSOR_ORB_SIZE,
        }}
        aria-hidden
        animate={{
          x: x - HALF,
          y: y - HALF,
          opacity: isVisible ? 0.75 : 0,
          scale: isVisible ? 1 : 0.85,
        }}
        transition={{
          x: tweenMain,
          y: tweenMain,
          opacity: { duration: 0.35, ease: "easeOut" },
          scale: { duration: 0.35, ease: "easeOut" },
        }}
      >
        {/* Very light noise/grain overlay for tactile feel */}
        <span
          className="absolute inset-0 opacity-[0.08] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundRepeat: "repeat",
          }}
          aria-hidden
        />
      </motion.div>
    </>
  );
}
