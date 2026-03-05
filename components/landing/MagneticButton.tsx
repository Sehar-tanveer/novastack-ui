"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const MAGNETIC_STRENGTH = 0.2;
const DAMPING = 0.15;

type Props = {
  children: ReactNode;
  className?: string;
  strength?: number;
  as?: "span" | "div";
};

export function MagneticButton({
  children,
  className,
  strength = MAGNETIC_STRENGTH,
  as: Comp = "span",
}: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = (e.clientX - centerX) * strength;
      const dy = (e.clientY - centerY) * strength;
      setOffset({ x: dx * DAMPING, y: dy * DAMPING });
    },
    [strength]
  );

  const handleMouseLeave = useCallback(() => {
    setOffset({ x: 0, y: 0 });
  }, []);

  return (
    <Comp onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} className={cn("inline-block", className)}>
      <motion.span
        ref={ref}
        className="inline-block"
        animate={{ x: offset.x, y: offset.y }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {children}
      </motion.span>
    </Comp>
  );
}
