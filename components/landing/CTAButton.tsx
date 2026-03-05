"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline";
  className?: string;
  size?: "default" | "lg";
};

export function CTAButton({
  href,
  children,
  variant = "primary",
  className,
  size = "lg",
}: Props) {
  return (
    <motion.span
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="inline-block"
    >
      <Link
        href={href}
        className={cn(
          "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          size === "lg" ? "h-11 px-8 text-sm" : "h-10 px-4 text-sm",
          variant === "primary" &&
            "bg-primary text-primary-foreground shadow-soft hover:shadow-lg hover:shadow-primary/30 hover:bg-primary/95",
          variant === "outline" &&
            "border border-input bg-background hover:shadow-md hover:border-primary/40 hover:bg-primary/5 hover:text-accent-foreground",
          className
        )}
      >
        <span className="relative z-10 flex items-center justify-center gap-2">
          {children}
        </span>
        {variant === "primary" && (
          <motion.span
            className="absolute inset-0 z-0 bg-gradient-to-r from-transparent via-white/25 to-transparent"
            initial={{ x: "-100%" }}
            whileHover={{ x: "100%" }}
            transition={{ duration: 0.6 }}
          />
        )}
      </Link>
    </motion.span>
  );
}
