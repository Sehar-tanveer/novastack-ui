export const SITE_CONFIG = {
  name: "NovaStack",
  tagline: "Scalable SaaS UI & Design System Framework",
  description:
    "Enterprise-ready design system and admin platform for building consistent, scalable SaaS products.",
} as const;

export const NAV_LINKS = [
  { href: "/#features", label: "Features" },
  { href: "/#projects", label: "Projects" },
  { href: "/#design", label: "Design" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Overview", icon: "LayoutDashboard" },
  { href: "/dashboard/analytics", label: "Analytics", icon: "BarChart3" },
  { href: "/dashboard/projects", label: "Projects", icon: "FolderKanban" },
  { href: "/dashboard/kanban", label: "Kanban", icon: "Columns" },
  { href: "/dashboard/team", label: "Team", icon: "Users" },
  { href: "/dashboard/settings", label: "Settings", icon: "Settings" },
  { href: "/dashboard/design-system", label: "Design System", icon: "Palette" },
] as const;

export const KANBAN_COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
] as const;
