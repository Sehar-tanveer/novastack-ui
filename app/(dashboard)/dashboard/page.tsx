"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useTransform, animate, useMotionValueEvent } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, FolderKanban, Users, TrendingUp } from "lucide-react";
import Link from "next/link";

type Stat = {
  label: string;
  value: number;
  change: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  Icon: any;
};

const STATS: Stat[] = [
  {
    label: "Total revenue",
    value: 42231,
    change: "+12.5%",
    prefix: "$",
    Icon: TrendingUp,
  },
  {
    label: "Active users",
    value: 2350,
    change: "+8.2%",
    Icon: Users,
  },
  {
    label: "Conversion",
    value: 3.2,
    change: "-0.4%",
    suffix: "%",
    decimals: 1,
    Icon: ArrowUpRight,
  },
];

const QUICK_LINKS = [
  { href: "/dashboard/analytics", label: "Analytics", icon: TrendingUp },
  { href: "/dashboard/projects", label: "Projects", icon: FolderKanban },
  { href: "/dashboard/team", label: "Team", icon: Users },
];

function StatCard({ stat, index }: { stat: Stat; index: number }) {
  const { label, value, change, prefix, suffix, decimals, Icon } = stat;
  const count = useMotionValue(0);
  const display = useTransform(count, (latest) => {
    const clamped = latest < 0 ? 0 : latest;
    const formatted =
      decimals != null
        ? clamped.toFixed(decimals)
        : Math.round(clamped).toLocaleString();
    return `${prefix ?? ""}${formatted}${suffix ?? ""}`;
  });
  const [displayText, setDisplayText] = useState(() => {
    const formatted =
      decimals != null ? (0).toFixed(decimals) : Math.round(0).toLocaleString();
    return `${prefix ?? ""}${formatted}${suffix ?? ""}`;
  });

  useMotionValueEvent(display, setDisplayText);

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 1.4,
      ease: "easeOut",
    });
    return () => controls.stop();
  }, [count, value]);

  const isPositive = change.startsWith("+");

  return (
    <motion.div
      className="group relative h-full rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-white to-violet-50/80 p-[1px] shadow-soft ring-1 ring-primary/10 dark:border-border dark:bg-card dark:ring-0"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
    >
      <div className="flex h-full flex-col rounded-2xl bg-white/90 p-4 dark:bg-card">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground/80">
              {label}
            </p>
          </div>
          <motion.span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary shadow-sm"
            animate={{ y: [0, -2, 0], rotate: [0, -4, 3, 0] }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              repeatType: "mirror",
              delay: index * 0.15,
            }}
          >
            <Icon className="h-4 w-4" />
          </motion.span>
        </div>
        <div className="mt-4">
          <div className="text-2xl font-bold text-foreground">
            {displayText}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            <span className={isPositive ? "text-emerald-600" : "text-destructive"}>
              {change}
            </span>{" "}
            from last month
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function DashboardOverviewPage() {
  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Welcome back
          </h1>
          <p className="mt-1 text-muted-foreground">
            Here&apos;s what&apos;s happening with your projects today.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="bg-gradient-to-br from-primary/5 via-white to-slate-50/90 border-primary/10 dark:bg-card dark:border-border">
            <CardHeader>
              <CardTitle>Quick actions</CardTitle>
              <p className="text-sm text-muted-foreground">
                Jump to key areas of the dashboard.
              </p>
            </CardHeader>
            <CardContent className="grid gap-2">
              {QUICK_LINKS.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className="flex items-center justify-between rounded-lg border border-border p-3 transition-colors hover:bg-muted/50">
                    <span className="flex items-center gap-3">
                      <link.icon className="h-5 w-5 text-primary" />
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
          <Card className="bg-gradient-to-br from-violet-50/80 via-white to-slate-50/90 border-primary/10 dark:bg-card dark:border-border">
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
              <p className="text-sm text-muted-foreground">
                Latest updates across your workspace.
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4">
                {[
                  "Project Alpha updated",
                  "New team member joined",
                  "Sprint 12 completed",
                ].map((item, i) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}
