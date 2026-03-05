"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MoreHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export type Project = {
  id: string;
  name: string;
  status: "active" | "paused" | "completed";
  progress: number;
  dueDate: string;
};

const MOCK_PROJECTS: Project[] = [
  { id: "1", name: "Alpha Dashboard", status: "active", progress: 78, dueDate: "2025-04-15" },
  { id: "2", name: "Beta API", status: "active", progress: 45, dueDate: "2025-05-01" },
  { id: "3", name: "Gamma Mobile", status: "paused", progress: 20, dueDate: "2025-06-10" },
  { id: "4", name: "Delta Design System", status: "completed", progress: 100, dueDate: "2025-03-01" },
  { id: "5", name: "Epsilon Analytics", status: "active", progress: 90, dueDate: "2025-04-20" },
];

const PAGE_SIZE = 3;

type SortKey = keyof Project | null;
type SortDir = "asc" | "desc";

export function ProjectsTable() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let list = MOCK_PROJECTS.filter(
      (p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.status.includes(search.toLowerCase())
    );
    if (sortKey) {
      list = [...list].sort((a, b) => {
        const aVal = a[sortKey];
        const bVal = b[sortKey];
        if (typeof aVal === "number" && typeof bVal === "number")
          return sortDir === "asc" ? aVal - bVal : bVal - aVal;
        const cmp = String(aVal).localeCompare(String(bVal));
        return sortDir === "asc" ? cmp : -cmp;
      });
    }
    return list;
  }, [search, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = useMemo(
    () => filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE),
    [filtered, page]
  );

  const toggleSort = (key: keyof Project) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleSelect = (id: string) => {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (selected.size === paginated.length) setSelected(new Set());
    else setSelected(new Set(paginated.map((p) => p.id)));
  };

  const SortIcon = ({ column }: { column: keyof Project }) => {
    if (sortKey !== column)
      return <ArrowUpDown className="ml-1 h-4 w-4 text-muted-foreground" />;
    return sortDir === "asc" ? (
      <ArrowUp className="ml-1 h-4 w-4" />
    ) : (
      <ArrowDown className="ml-1 h-4 w-4" />
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <Input
          placeholder="Search projects..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          className="max-w-sm"
        />
      </div>

      <div className="rounded-xl border border-primary/10 overflow-hidden bg-white/50 dark:border-border dark:bg-transparent">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-10 px-4 py-3 text-left">
                <input
                  type="checkbox"
                  checked={
                    paginated.length > 0 && selected.size === paginated.length
                  }
                  onChange={toggleSelectAll}
                  className="rounded border-input"
                />
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  type="button"
                  className="flex items-center font-medium"
                  onClick={() => toggleSort("name")}
                >
                  Name
                  <SortIcon column="name" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  type="button"
                  className="flex items-center font-medium"
                  onClick={() => toggleSort("status")}
                >
                  Status
                  <SortIcon column="status" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  type="button"
                  className="flex items-center font-medium"
                  onClick={() => toggleSort("progress")}
                >
                  Progress
                  <SortIcon column="progress" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  type="button"
                  className="flex items-center font-medium"
                  onClick={() => toggleSort("dueDate")}
                >
                  Due date
                  <SortIcon column="dueDate" />
                </button>
              </th>
              <th className="w-10 px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            <AnimatePresence mode="popLayout">
              {paginated.map((row) => (
                <motion.tr
                  key={row.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={`border-b border-border transition-colors last:border-0 hover:bg-muted/30 ${
                    selected.has(row.id) ? "bg-primary/5" : ""
                  }`}
                >
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={selected.has(row.id)}
                      onChange={() => toggleSelect(row.id)}
                      className="rounded border-input"
                    />
                  </td>
                  <td className="px-4 py-3 font-medium">{row.name}</td>
                  <td className="px-4 py-3">
                    <Badge
                      variant={
                        row.status === "active"
                          ? "success"
                          : row.status === "completed"
                            ? "secondary"
                            : "warning"
                      }
                    >
                      {row.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">{row.progress}%</td>
                  <td className="px-4 py-3 text-muted-foreground">{row.dueDate}</td>
                  <td className="px-4 py-3">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of{" "}
          {filtered.length}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm">
            Page {page + 1} of {totalPages || 1}
          </span>
          <Button
            variant="outline"
            size="icon-sm"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page >= totalPages - 1}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
