"use client";

import { useState } from "react";
import { motion, Reorder, useDragControls } from "framer-motion";
import { GripVertical } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { KANBAN_COLUMNS } from "@/lib/constants";

export type KanbanItem = {
  id: string;
  title: string;
  column: string;
  description?: string;
};

const INITIAL_ITEMS: KanbanItem[] = [
  { id: "1", title: "Design review", column: "todo", description: "Review new mockups" },
  { id: "2", title: "API integration", column: "in-progress", description: "Connect auth API" },
  { id: "3", title: "Deploy staging", column: "in-progress", description: "CI/CD pipeline" },
  { id: "4", title: "User testing", column: "done", description: "Completed round 1" },
  { id: "5", title: "Documentation", column: "todo", description: "Update README" },
  { id: "6", title: "Bug fix #234", column: "done" },
];

function KanbanCard({
  item,
  onRemove,
}: {
  item: KanbanItem;
  onRemove: (id: string) => void;
}) {
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={dragControls}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="cursor-grab active:cursor-grabbing list-none"
    >
      <motion.div
        onPointerDown={(e) => dragControls.start(e)}
        className="rounded-xl border border-border bg-card p-3 shadow-soft transition-shadow hover:shadow-medium"
      >
        <div className="flex items-start gap-2">
          <GripVertical className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <div className="min-w-0 flex-1">
            <p className="font-medium text-foreground">{item.title}</p>
            {item.description && (
              <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
            )}
          </div>
        </div>
      </motion.div>
    </Reorder.Item>
  );
}

export function KanbanBoard() {
  const [items, setItems] = useState<KanbanItem[]>(INITIAL_ITEMS);

  const getItemsForColumn = (columnId: string) =>
    items.filter((i) => i.column === columnId);

  const moveToColumn = (itemId: string, columnId: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, column: columnId } : i))
    );
  };

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {KANBAN_COLUMNS.map((col) => (
        <motion.div
          key={col.id}
          layout
          className="min-w-[280px] flex-1 rounded-xl border border-border bg-muted/20 p-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <h3 className="mb-4 font-semibold text-foreground">{col.title}</h3>
          <Reorder.Group
            axis="y"
            values={getItemsForColumn(col.id)}
            onReorder={(reordered) => {
              setItems((prev) => {
                const others = prev.filter((i) => i.column !== col.id);
                const updated = reordered.map((i) => ({ ...i, column: col.id }));
                return [...others, ...updated];
              });
            }}
            className="space-y-2"
          >
            {getItemsForColumn(col.id).map((item) => (
              <KanbanCard key={item.id} item={item} onRemove={() => {}} />
            ))}
          </Reorder.Group>
        </motion.div>
      ))}
    </div>
  );
}
