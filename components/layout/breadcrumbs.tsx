"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const LABELS: Record<string, string> = {
  dashboard: "Dashboard",
  analytics: "Analytics",
  projects: "Projects",
  kanban: "Kanban",
  team: "Team",
  settings: "Settings",
  "design-system": "Design System",
};

export function Breadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length <= 1) {
    return (
      <span className="text-sm font-medium text-foreground">
        {LABELS.dashboard || "Overview"}
      </span>
    );
  }

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm">
      <Link
        href="/dashboard"
        className="text-muted-foreground transition-colors hover:text-foreground"
      >
        Dashboard
      </Link>
      {segments.slice(1).map((segment, i) => {
        const href = "/" + segments.slice(0, i + 2).join("/");
        const label = LABELS[segment] || segment.replace(/-/g, " ");
        const isLast = i === segments.length - 2;

        return (
          <span key={href} className="flex items-center gap-1.5">
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
            {isLast ? (
              <span className="font-medium text-foreground capitalize">{label}</span>
            ) : (
              <Link
                href={href}
                className="text-muted-foreground transition-colors hover:text-foreground capitalize"
              >
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
