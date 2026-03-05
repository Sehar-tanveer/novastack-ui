"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { Button } from "@/components/ui/button";
import { Plus, FolderKanban } from "lucide-react";
import { ProjectsTable } from "@/features/projects/projects-table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ProjectsPage() {
  const [newProjectOpen, setNewProjectOpen] = useState(false);
  const [formName, setFormName] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formDueDate, setFormDueDate] = useState("");

  const handleOpenNewProject = () => setNewProjectOpen(true);
  const handleCloseNewProject = () => {
    setNewProjectOpen(false);
    setFormName("");
    setFormDescription("");
    setFormDueDate("");
  };
  const handleSubmitNewProject = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit – just close
    handleCloseNewProject();
  };

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Header section */}
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 via-white to-violet-50/60 px-6 py-6 shadow-soft ring-1 ring-primary/5 dark:border-border dark:from-card dark:via-card dark:to-card dark:ring-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                  <FolderKanban className="h-5 w-5" />
                </span>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  Projects
                </h1>
              </div>
              <p className="mt-2 text-muted-foreground">
                Manage and track your projects in one place.
              </p>
            </div>
            <Button
              onClick={handleOpenNewProject}
              className="gap-2 rounded-xl bg-primary shadow-sm hover:bg-primary/90 hover:shadow-md hover:shadow-primary/20"
            >
              <Plus className="h-4 w-4" />
              New project
            </Button>
          </div>
        </motion.div>

        {/* Table card */}
        <motion.div
          className="rounded-2xl border border-primary/10 bg-card p-4 shadow-soft ring-1 ring-primary/5 md:p-6 dark:border-border dark:ring-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          <ProjectsTable />
        </motion.div>
      </div>

      {/* New project modal */}
      <Dialog open={newProjectOpen} onOpenChange={setNewProjectOpen}>
        <DialogContent className="max-w-md border-primary/15 shadow-lg dark:border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-xl">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
                <Plus className="h-4 w-4" />
              </span>
              New project
            </DialogTitle>
            <DialogDescription>
              Add a new project. Fill in the details below.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmitNewProject} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label htmlFor="project-name">Project name</Label>
              <Input
                id="project-name"
                placeholder="e.g. Alpha Dashboard"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-desc">Description</Label>
              <textarea
                id="project-desc"
                placeholder="Brief description of the project..."
                value={formDescription}
                onChange={(e) => setFormDescription(e.target.value)}
                rows={3}
                className="flex w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-primary/20 focus-visible:ring-primary/30"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="project-due">Due date</Label>
              <Input
                id="project-due"
                type="date"
                value={formDueDate}
                onChange={(e) => setFormDueDate(e.target.value)}
                className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
              />
            </div>
            <DialogFooter className="gap-2 pt-4 sm:gap-0">
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseNewProject}
                className="rounded-lg"
              >
                Cancel
              </Button>
              <Button type="submit" className="rounded-lg">
                Create project
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </PageTransition>
  );
}
