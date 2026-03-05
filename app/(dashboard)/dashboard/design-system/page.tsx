"use client";

import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/page-transition";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { AlertCircle, Inbox } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const SECTION_CLASS = "space-y-6";

export default function DesignSystemPage() {
  const { toast } = useToast();

  return (
    <PageTransition>
      <div className="space-y-12 pb-12">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Design System
          </h1>
          <p className="mt-1 text-muted-foreground">
            Typography, colors, spacing, and component variants. Use this page as the single source of truth.
          </p>
        </div>

        {/* Typography */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Typography</h2>
          <Card>
            <CardHeader>
              <CardTitle>Type scale</CardTitle>
              <CardDescription>Font sizes and weights for hierarchy.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-4xl font-bold tracking-tight">Heading 1 — 4xl bold</p>
              <p className="text-3xl font-semibold">Heading 2 — 3xl semibold</p>
              <p className="text-2xl font-semibold">Heading 3 — 2xl semibold</p>
              <p className="text-xl font-medium">Heading 4 — xl medium</p>
              <p className="text-lg font-medium">Large — lg medium</p>
              <p className="text-base">Body — base regular</p>
              <p className="text-sm text-muted-foreground">Small — sm muted</p>
              <p className="text-xs text-muted-foreground">Caption — xs muted</p>
            </CardContent>
          </Card>
        </section>

        {/* Colors */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Color palette</h2>
          <Card>
            <CardHeader>
              <CardTitle>Semantic tokens</CardTitle>
              <CardDescription>Use CSS variables for theming.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { name: "Background", class: "bg-background border border-border" },
                  { name: "Foreground", class: "bg-foreground" },
                  { name: "Primary", class: "bg-primary" },
                  { name: "Secondary", class: "bg-secondary" },
                  { name: "Muted", class: "bg-muted" },
                  { name: "Accent", class: "bg-accent" },
                  { name: "Destructive", class: "bg-destructive" },
                  { name: "Card", class: "bg-card border border-border" },
                ].map((c) => (
                  <div key={c.name} className="space-y-2">
                    <div className={`h-12 rounded-lg ${c.class}`} />
                    <p className="text-xs font-medium text-muted-foreground">{c.name}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Spacing */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Spacing</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap items-end gap-4">
                {[1, 2, 3, 4, 6, 8, 10, 12].map((n) => (
                  <div key={n} className="flex flex-col items-center gap-2">
                    <div
                      className="bg-primary rounded"
                      style={{ width: `${n * 4}px`, height: `${n * 4}px` }}
                    />
                    <span className="text-xs text-muted-foreground">{n}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                Scale: 1 = 4px. Use spacing-* utilities (p-4, gap-6, etc.).
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Border radius */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Border radius</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-wrap gap-6">
                {["rounded-sm", "rounded-md", "rounded-lg", "rounded-xl", "rounded-2xl", "rounded-full"].map((r) => (
                  <div key={r} className="flex flex-col items-center gap-2">
                    <div className={`h-14 w-14 bg-primary ${r}`} />
                    <span className="text-xs text-muted-foreground">{r}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Shadows */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Shadows</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {["shadow-soft", "shadow-medium", "shadow-large"].map((s) => (
              <Card key={s} className={`${s} border-0`}>
                <CardContent className="pt-6">
                  <p className="text-sm font-medium">{s}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Buttons */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Buttons</h2>
          <Card>
            <CardHeader>
              <CardTitle>Variants</CardTitle>
              <CardDescription>Primary, secondary, outline, ghost, link, destructive.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
              <Button variant="destructive">Destructive</Button>
            </CardContent>
            <CardContent className="pt-0">
              <p className="mb-3 text-sm font-medium text-muted-foreground">Sizes</p>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
                <Button size="icon">
                  <span className="sr-only">Icon</span>
                  <AlertCircle className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Inputs */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Inputs</h2>
          <Card>
            <CardHeader>
              <CardTitle>States</CardTitle>
              <CardDescription>Default, focus, disabled, error (validation).</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="ds-input-default">Default</Label>
                <Input id="ds-input-default" placeholder="Placeholder" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ds-input-disabled">Disabled</Label>
                <Input id="ds-input-disabled" placeholder="Disabled" disabled />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="ds-input-error">With error</Label>
                <Input id="ds-input-error" className="border-destructive" placeholder="Error state" />
                <p className="text-sm text-destructive">This field is required.</p>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Select */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Select</h2>
          <Card>
            <CardContent className="pt-6">
              <Select>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Choose option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="a">Option A</SelectItem>
                  <SelectItem value="b">Option B</SelectItem>
                  <SelectItem value="c">Option C</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>
        </section>

        {/* Tabs */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Tabs</h2>
          <Card>
            <CardContent className="pt-6">
              <Tabs defaultValue="one">
                <TabsList>
                  <TabsTrigger value="one">Tab one</TabsTrigger>
                  <TabsTrigger value="two">Tab two</TabsTrigger>
                  <TabsTrigger value="three">Tab three</TabsTrigger>
                </TabsList>
                <TabsContent value="one" className="pt-4">
                  Content for tab one.
                </TabsContent>
                <TabsContent value="two" className="pt-4">
                  Content for tab two.
                </TabsContent>
                <TabsContent value="three" className="pt-4">
                  Content for tab three.
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </section>

        {/* Badges */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Badges</h2>
          <Card>
            <CardContent className="pt-6 flex flex-wrap gap-2">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
            </CardContent>
          </Card>
        </section>

        {/* Cards */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Cards</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Card title</CardTitle>
                <CardDescription>Supporting description for the card.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Card body content. Rounded-2xl, soft shadow, hover lift.</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>With footer</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">Content here.</p>
              </CardContent>
              <CardContent className="pt-0 flex justify-end gap-2">
                <Button variant="outline" size="sm">Cancel</Button>
                <Button size="sm">Save</Button>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Alerts */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Alerts</h2>
          <div className="space-y-4">
            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Default</AlertTitle>
              <AlertDescription>Default alert message.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>Destructive alert for errors.</AlertDescription>
            </Alert>
            <Alert variant="success">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Success</AlertTitle>
              <AlertDescription>Success variant.</AlertDescription>
            </Alert>
          </div>
        </section>

        {/* Toast */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Toast</h2>
          <Card>
            <CardContent className="pt-6 flex flex-wrap gap-2">
              <Button
                variant="outline"
                onClick={() => toast({ title: "Default toast", description: "Message here." })}
              >
                Show default toast
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Success",
                    description: "Action completed.",
                    variant: "success",
                  })
                }
              >
                Success toast
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Table */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Tables</h2>
          <Card>
            <CardContent className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="px-4 py-3 text-left font-medium">Name</th>
                    <th className="px-4 py-3 text-left font-medium">Status</th>
                    <th className="px-4 py-3 text-left font-medium">Role</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border hover:bg-muted/30">
                    <td className="px-4 py-3">Row one</td>
                    <td className="px-4 py-3"><Badge variant="success">Active</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">Admin</td>
                  </tr>
                  <tr className="border-b border-border hover:bg-muted/30">
                    <td className="px-4 py-3">Row two</td>
                    <td className="px-4 py-3"><Badge variant="secondary">Paused</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">Member</td>
                  </tr>
                </tbody>
              </table>
            </CardContent>
          </Card>
        </section>

        {/* Empty state */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Empty state</h2>
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4">
                <Inbox className="h-10 w-10 text-muted-foreground" />
              </div>
              <h3 className="mt-4 font-semibold text-foreground">No items yet</h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Get started by creating your first item. This message helps users understand the next step.
              </p>
              <Button className="mt-4">Create item</Button>
            </CardContent>
          </Card>
        </section>

        {/* Loading / Skeletons */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Loading states</h2>
          <Card>
            <CardHeader>
              <Skeleton className="h-6 w-32" />
              <Skeleton className="h-4 w-48" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        </section>

        {/* Modal */}
        <section className={SECTION_CLASS}>
          <h2 className="text-lg font-semibold text-foreground">Modal</h2>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Open modal</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Modal title</DialogTitle>
                <DialogDescription>
                  Modal description. Scale animation on open.
                </DialogDescription>
              </DialogHeader>
              <div className="py-4">
                <p className="text-sm text-muted-foreground">Body content.</p>
              </div>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Confirm</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </section>
      </div>
    </PageTransition>
  );
}
