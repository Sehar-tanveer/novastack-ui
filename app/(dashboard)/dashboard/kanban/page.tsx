"use client";

import { PageTransition } from "@/components/layout/page-transition";
import { KanbanBoard } from "@/features/kanban/kanban-board";

export default function KanbanPage() {
  return (
    <PageTransition>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Kanban
          </h1>
          <p className="mt-1 text-muted-foreground">
            Drag and drop to update status.
          </p>
        </div>
        <KanbanBoard />
      </div>
    </PageTransition>
  );
}
