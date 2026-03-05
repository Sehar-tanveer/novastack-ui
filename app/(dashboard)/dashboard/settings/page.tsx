"use client";

import { motion } from "framer-motion";
import { Moon, Sun, Bell, User, Shield, Settings } from "lucide-react";
import { PageTransition } from "@/components/layout/page-transition";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/store/use-app-store";

export default function SettingsPage() {
  const theme = useAppStore((s) => s.theme);
  const setTheme = useAppStore((s) => s.setTheme);

  return (
    <PageTransition>
      <div className="space-y-8">
        {/* Hero-style header */}
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 via-white to-violet-50/60 px-6 py-6 shadow-soft ring-1 ring-primary/5 dark:border-border dark:from-card dark:via-card dark:to-card dark:ring-0"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-primary">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                  <Settings className="h-5 w-5" />
                </span>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">Settings</h1>
              </div>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground">
                Manage your profile, theme, notifications, and security from one place.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Settings grid */}
        <div className="grid gap-6 md:grid-cols-2 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.02 }}
          >
          <Card className="border-primary/10 dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <User className="h-5 w-5 text-primary" />
                  Profile
                </CardTitle>
                <CardDescription>Update your display name and email.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Jane Doe"
                    defaultValue="Jane Doe"
                    className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    defaultValue="you@company.com"
                    className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
                  />
                </div>
                <Button className="rounded-lg">Save changes</Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <Card className="border-primary/10 dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sun className="h-5 w-5 text-primary" />
                  Theme
                </CardTitle>
                <CardDescription>Choose light, dark, or follow your system.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {(["light", "dark", "system"] as const).map((t) => {
                  const isActive = theme === t;
                  return (
                    <Button
                      key={t}
                      variant={isActive ? "default" : "outline"}
                      size="sm"
                      onClick={() => setTheme(t)}
                      className={`rounded-full px-4 ${
                        isActive ? "shadow-soft" : "border-primary/20 hover:border-primary/40"
                      }`}
                    >
                      {t === "light" && <Sun className="mr-2 h-4 w-4" />}
                      {t === "dark" && <Moon className="mr-2 h-4 w-4" />}
                      {t === "system" && <span className="mr-2 text-xs">◎</span>}
                      {t === "system" ? "System" : t.charAt(0).toUpperCase() + t.slice(1)}
                    </Button>
                  );
                })}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.08 }}
          >
            <Card className="border-primary/10 dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-primary" />
                  Notifications
                </CardTitle>
                <CardDescription>Configure how you receive updates.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { id: "notif-email", label: "Email notifications", description: "Announcements and activity" },
                  { id: "notif-push", label: "Push notifications", description: "Mentions and important alerts" },
                  { id: "notif-digest", label: "Weekly digest", description: "Summary every Monday" },
                ].map((item, idx) => (
                  <label
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2 text-sm transition-colors hover:border-primary/30 hover:bg-muted/70"
                  >
                    <span className="flex flex-col">
                      <span className="font-medium text-foreground">{item.label}</span>
                      <span className="text-xs text-muted-foreground">{item.description}</span>
                    </span>
                    <input
                      id={item.id}
                      type="checkbox"
                      defaultChecked={idx !== 1}
                      className="h-4 w-4 rounded border-input accent-primary"
                    />
                  </label>
                ))}
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.11 }}
          >
            <Card className="border-primary/10 dark:border-border">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Security
                </CardTitle>
                <CardDescription>Update your password and keep your account secure.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="current-password">Current password</Label>
                  <Input
                    id="current-password"
                    type="password"
                    className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="new-password">New password</Label>
                  <Input
                    id="new-password"
                    type="password"
                    className="rounded-lg border-primary/20 focus-visible:ring-primary/30"
                  />
                </div>
                <Button variant="outline" className="rounded-lg">
                  Update password
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
