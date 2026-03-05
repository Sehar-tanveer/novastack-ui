"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LayoutDashboard, BarChart3, FolderKanban, Users, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { DASHBOARD_NAV } from "@/lib/constants";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  BarChart3,
  FolderKanban,
  Columns: FolderKanban,
  Users,
  Settings,
  Palette: BarChart3,
};

export function CommandBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const filtered = query.trim()
    ? DASHBOARD_NAV.filter((item) =>
        item.label.toLowerCase().includes(query.toLowerCase())
      )
    : DASHBOARD_NAV;

  const navigate = useCallback(
    (href: string) => {
      router.push(href);
      setOpen(false);
      setQuery("");
    },
    [router]
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={cn(
          "flex w-full max-w-[220px] items-center gap-2 rounded-full border border-primary/15 bg-white/80 px-3 py-2 text-sm text-muted-foreground shadow-sm transition-colors hover:border-primary/25 hover:bg-white hover:text-foreground dark:border-border dark:bg-muted/50 dark:hover:bg-muted"
        )}
      >
        <Search className="h-4 w-4 shrink-0" />
        <span>Search...</span>
        <kbd className="pointer-events-none ml-auto hidden h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showClose={true} className="gap-0 p-0 sm:max-w-[420px]">
          <DialogTitle className="sr-only">Command palette</DialogTitle>
          <DialogDescription className="sr-only">
            Search and navigate to dashboard pages
          </DialogDescription>
          <div className="flex items-center border-b border-border px-3">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input
              placeholder="Search pages..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
              autoFocus
            />
          </div>
          <div className="max-h-[280px] overflow-y-auto py-2">
            <AnimatePresence mode="wait">
              {filtered.length ? (
                <motion.ul
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-0.5"
                >
                  {filtered.map((item, i) => {
                    const Icon = iconMap[item.icon];
                    return (
                      <li key={item.href}>
                        <button
                          type="button"
                          onClick={() => navigate(item.href)}
                          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm hover:bg-accent hover:text-accent-foreground"
                        >
                          {Icon && <Icon className="h-4 w-4 shrink-0" />}
                          <span>{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </motion.ul>
              ) : (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="px-3 py-6 text-center text-sm text-muted-foreground"
                >
                  No results found.
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
