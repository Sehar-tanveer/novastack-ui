"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  className?: string;
  size?: "default" | "lg";
};

export function GradientBorderCTA({ href, children, className, size = "lg" }: Props) {
  return (
    <motion.span
      className={cn("inline-block rounded-xl p-[2px] animate-gradient-border", className)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
    >
      <Link
        href={href}
        className={cn(
          "relative flex items-center justify-center gap-2 overflow-hidden rounded-[10px] font-medium bg-primary text-primary-foreground shadow-soft transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          size === "lg" ? "h-11 px-8 text-sm" : "h-10 px-4 text-sm"
        )}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
        <motion.span
          className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 0.6 }}
        />
      </Link>
    </motion.span>
  );
}
