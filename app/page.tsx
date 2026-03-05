"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FolderKanban,
  LayoutDashboard,
  Columns,
  BarChart3,
  Users,
  Palette,
  Code2,
  Zap,
  Layers,
  Type,
  Box,
  Sparkles,
  Component,
  Moon,
  FileCode,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/constants";
import { CursorOrb } from "@/components/landing/CursorOrb";
import { CTAButton } from "@/components/landing/CTAButton";
import { MagneticButton } from "@/components/landing/MagneticButton";
import { GradientBorderCTA } from "@/components/landing/GradientBorderCTA";

const fadeUp = { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.08 } } };

const HERO_TAGLINE_WORDS = SITE_CONFIG.tagline.split(/\s+/);
const HERO_TAGLINE_PURPLE_START = 4; // "Design System Framework" in primary
const HERO_STATS = [
  { icon: Component, label: "20+ components" },
  { icon: FileCode, label: "100% TypeScript" },
  { icon: Moon, label: "Dark mode" },
];
const TRUST_STRIP = "Used by 500+ teams";

function HeroPreviewLoop() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="grid grid-cols-3 gap-2 w-full max-w-md">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="rounded-lg bg-white/80 shadow-soft border border-primary/10 h-16"
            initial={{ opacity: 0.6, scale: 0.95 }}
            animate={{
              opacity: [0.6, 1, 0.6],
              scale: [0.95, 1, 0.95],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
        <motion.div
          className="col-span-3 rounded-lg bg-white/90 shadow-soft border border-primary/10 h-20 flex items-end gap-1 p-2"
          initial={{ opacity: 0.8 }}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          {[40, 65, 45, 80, 55].map((h, i) => (
            <motion.span
              key={i}
              className="flex-1 rounded-sm bg-primary/40 min-w-[8px]"
              initial={{ height: 0 }}
              animate={{ height: [`${h}%`, `${Math.min(100, h + 10)}%`, `${h}%`] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.1 }}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}

const FEATURES = [
  {
    icon: Zap,
    title: "Lightning-fast UI",
    description: "Built on React Server Components and optimized for core web vitals.",
    color: "bg-violet-500/10 text-violet-600",
  },
  {
    icon: Layers,
    title: "Modular architecture",
    description: "Feature-based structure that scales with your team and product.",
    color: "bg-emerald-500/10 text-emerald-600",
  },
  {
    icon: Palette,
    title: "Design tokens",
    description: "Consistent spacing, typography, and theming with CSS variables.",
    color: "bg-amber-500/10 text-amber-600",
  },
  {
    icon: Code2,
    title: "Type-safe components",
    description: "Full TypeScript and variant-based components with CVA.",
    color: "bg-blue-500/10 text-blue-600",
  },
];

const PROJECT_FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Project overview",
    description: "Track KPIs, recent activity, and quick actions from a single dashboard.",
    href: "/dashboard",
  },
  {
    icon: FolderKanban,
    title: "Projects & tasks",
    description: "Sortable tables, filters, pagination, and row actions for project management.",
    href: "/dashboard/projects",
  },
  {
    icon: Columns,
    title: "Kanban boards",
    description: "Drag-and-drop columns (Todo, In Progress, Done) with smooth animations.",
    href: "/dashboard/kanban",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Charts, KPIs, and insight panels to measure project and product health.",
    href: "/dashboard/analytics",
  },
  {
    icon: Users,
    title: "Team",
    description: "Member grid, roles, invites, and avatar stacks for collaboration.",
    href: "/dashboard/team",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "For side projects and small teams.",
    features: ["Up to 3 projects", "Community support", "Design system access"],
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    description: "For growing product teams.",
    features: ["Unlimited projects", "Priority support", "Custom themes", "SSO"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large organizations.",
    features: ["Everything in Pro", "Dedicated success", "SLA", "On-prem option"],
  },
];

const FAQ_ITEMS = [
  {
    q: "What is NovaStack?",
    a: "NovaStack is a production-ready SaaS UI framework and design system. It provides a complete admin platform, marketing site, auth flows, and a documented component library so you can ship faster with consistency.",
  },
  {
    q: "Can I use it with my existing stack?",
    a: "Yes. NovaStack is built on Next.js 14 (App Router), React, and TypeScript. You can adopt the design system and layout patterns incrementally or use the full starter as a base.",
  },
  {
    q: "Is it accessible?",
    a: "We use Radix UI primitives and follow WCAG-oriented patterns. Contrast, focus states, and keyboard navigation are built into the design tokens and components.",
  },
  {
    q: "How do I get started?",
    a: "Clone the repo, run npm install and npm run dev, then open the dashboard and design system pages. Use the design system page as the single source of truth for your UI patterns.",
  },
];

export default function MarketingPage() {
  const headerRef = useRef<HTMLElement>(null);
  const [orbPosition, setOrbPosition] = useState({ x: 0, y: 0 });
  const [orbVisible, setOrbVisible] = useState(false);
  const targetRef = useRef({ x: 0, y: 0 });

  const { scrollYProgress } = useScroll({ target: headerRef, offset: ["start start", "end start"] });
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0.25]);
  const headlineY = useTransform(scrollYProgress, [0, 0.4], [0, 24]);

  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let ctx: gsap.Context | null = null;
    const id = requestAnimationFrame(() => {
      const el = headlineRef.current;
      if (!el) return;
      const words = el.querySelectorAll<HTMLElement>(".hero-word");
      if (!words.length) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          words,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.065,
            delay: 0.25,
            ease: "power3.out",
            overwrite: "auto",
          }
        );
      }, el);
    });
    return () => {
      cancelAnimationFrame(id);
      ctx?.revert();
    };
  }, []);

  const handleHeaderMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!headerRef.current) return;
      const rect = headerRef.current.getBoundingClientRect();
      targetRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      setOrbVisible(true);
      setOrbPosition(targetRef.current);
    },
    []
  );

  const handleHeaderMouseLeave = useCallback(() => {
    setOrbVisible(false);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50/90">
      {/* Hero */}
      <header
        ref={headerRef}
        onMouseMove={handleHeaderMouseMove}
        onMouseLeave={handleHeaderMouseLeave}
        className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 via-white to-slate-50/80"
      >
        {/* Light check pattern overlay */}
        <div className="hero-check-pattern absolute inset-0 pointer-events-none" aria-hidden />

        {/* Single cursor-following blurred orb - above content, pointer-events-none so clicks pass through */}
        <CursorOrb
          x={orbPosition.x}
          y={orbPosition.y}
          isVisible={orbVisible}
          className="z-20"
        />

        <nav className="nav-bar fixed left-1/2 top-3 z-30 flex h-14 w-full max-w-6xl -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-slate-100/95 px-4 shadow-md shadow-primary/10 backdrop-blur-md sm:top-4 sm:px-5">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-primary transition-opacity hover:opacity-90 sm:text-xl"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 text-primary">
              <Sparkles className="h-4 w-4 sm:h-4 sm:w-4" />
            </span>
            {SITE_CONFIG.name}
          </Link>
          <div className="hidden items-center gap-1 sm:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-0 rounded-full bg-primary/10 opacity-0 transition-opacity duration-200 group-hover:opacity-100" aria-hidden />
              </a>
            ))}
            <span className="mx-1 h-4 w-px bg-border" aria-hidden />
            <Link href="/login">
              <Button
                variant="ghost"
                className="rounded-full font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-foreground"
              >
                Log in
              </Button>
            </Link>
            <CTAButton href="/register" size="default" className="rounded-full">
              Get started
            </CTAButton>
          </div>
        </nav>

        <motion.section
          className="relative z-10 mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-32"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
            <div className="min-w-0 flex-1">
              <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-medium text-primary">
                  Design system · Next.js 14
                </span>
              </motion.div>
              <motion.div className="mt-4" style={{ opacity: headlineOpacity, y: headlineY }}>
                <h1
                  ref={headlineRef}
                  className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
                >
                  {HERO_TAGLINE_WORDS.map((word, i) => (
                    <span
                      key={`${word}-${i}`}
                      className={`hero-word inline-block mr-[0.25em] opacity-0 ${i >= HERO_TAGLINE_PURPLE_START ? "text-primary" : "text-foreground"}`}
                    >
                      {word}
                    </span>
                  ))}
                </h1>
              </motion.div>
              <motion.p
                className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
                variants={fadeUp}
              >
                {SITE_CONFIG.description}
              </motion.p>
              <motion.div className="mt-10 flex flex-wrap gap-4" variants={fadeUp}>
                <MagneticButton>
                  <GradientBorderCTA href="/register" size="lg">
                    Start building
                    <ArrowRight className="h-4 w-4" />
                  </GradientBorderCTA>
                </MagneticButton>
                <MagneticButton>
                  <CTAButton href="/dashboard" variant="outline" size="lg">
                    View dashboard
                  </CTAButton>
                </MagneticButton>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUp}
              className="relative shrink-0 overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-white via-primary/[0.03] to-violet-100/60 px-6 py-5 shadow-lg shadow-primary/10 ring-1 ring-primary/15 backdrop-blur-sm lg:px-8 lg:py-6"
              whileHover={{
                boxShadow: "0 20px 40px -12px hsl(262 83% 58% / 0.18), 0 0 0 1px hsl(262 83% 58% / 0.12)",
                transition: { duration: 0.25 },
              }}
            >
              {/* Top-edge accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary/60 via-violet-400/50 to-primary/60" aria-hidden />
              <div className="relative">
                <p className="text-base font-bold tracking-tight text-foreground sm:text-lg">
                  {TRUST_STRIP}
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:gap-4">
                  {HERO_STATS.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-3 rounded-xl py-1.5 pr-2 text-sm font-medium text-foreground transition-colors hover:bg-primary/5 sm:text-base"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 text-primary shadow-sm">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-16 rounded-2xl border border-primary/20 bg-card/80 p-1 shadow-large ring-1 ring-primary/5 backdrop-blur-sm overflow-hidden"
            variants={fadeUp}
            whileHover={{ boxShadow: "0 20px 40px -12px hsl(262 83% 58% / 0.15)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/5 to-violet-100/50 flex items-center justify-center relative">
              <HeroPreviewLoop />
            </div>
          </motion.div>
        </motion.section>

        <div className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
          <a
            href="#features"
            className="flex flex-col items-center gap-1 text-muted-foreground hover:text-foreground"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
            <span className="text-xs">Scroll</span>
          </a>
        </div>
      </header>

      {/* Features */}
      <section id="features" className="border-b border-border bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Built for scale
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              A design-driven architecture that keeps your UI consistent and your code maintainable.
            </p>
          </motion.div>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft transition-all hover:shadow-medium hover:border-primary/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
              >
                <div className={`inline-flex rounded-xl p-2.5 ${feature.color}`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="border-b border-border bg-gradient-to-b from-violet-50/90 to-slate-100/80 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Project management
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Everything you need to run projects
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              From overview to Kanban, analytics, and team — manage projects without leaving the dashboard.
            </p>
          </motion.div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECT_FEATURES.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  href={item.href}
                  className="group block rounded-2xl border border-border bg-white p-6 shadow-soft transition-all hover:border-primary/30 hover:shadow-medium"
                >
                  <div className="inline-flex rounded-xl bg-primary/10 p-2.5 text-primary">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Open in dashboard
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Design system */}
      <section id="design" className="border-b border-border bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1 text-sm font-medium text-amber-700">
              <Sparkles className="h-4 w-4" />
              Design system
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Consistent, accessible, and beautiful
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
              Typography scale, color tokens, spacing, and 20+ components. One source of truth for your product UI.
            </p>
          </motion.div>
          <motion.div
            className="mt-16 rounded-2xl border border-border bg-gradient-to-br from-slate-50 via-white to-violet-50/40 p-8 sm:p-10"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-soft border border-border">
                <Type className="h-8 w-8 text-primary" />
                <span className="mt-3 text-sm font-medium text-foreground">Typography</span>
                <p className="mt-1 text-xs text-muted-foreground">Scale & weights</p>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-soft border border-border">
                <div className="h-10 w-10 rounded-lg bg-primary" />
                <span className="mt-3 text-sm font-medium text-foreground">Colors</span>
                <p className="mt-1 text-xs text-muted-foreground">Semantic tokens</p>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-soft border border-border">
                <Box className="h-8 w-8 text-primary" />
                <span className="mt-3 text-sm font-medium text-foreground">Components</span>
                <p className="mt-1 text-xs text-muted-foreground">Buttons, cards, forms</p>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-soft border border-border">
                <Palette className="h-8 w-8 text-primary" />
                <span className="mt-3 text-sm font-medium text-foreground">Theming</span>
                <p className="mt-1 text-xs text-muted-foreground">Light & dark</p>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <CTAButton href="/dashboard/design-system" variant="primary" size="lg">
                Explore design system
                <ArrowRight className="h-4 w-4" />
              </CTAButton>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-border bg-slate-50/90 py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Simple pricing
            </h2>
            <p className="mt-4 text-muted-foreground">
              Start free, upgrade when you need more.
            </p>
          </motion.div>
          <div className="mt-16 grid gap-8 lg:grid-cols-3">
            {PRICING.map((plan) => (
              <motion.div
                key={plan.name}
                className={`relative rounded-2xl border p-6 ${
                  plan.highlighted
                    ? "border-primary bg-primary/5 shadow-glow"
                    : "border-border bg-card"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                {plan.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-0.5 text-xs font-medium text-primary-foreground">
                    Popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-foreground">{plan.name}</h3>
                <p className="mt-1 text-muted-foreground">{plan.description}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
                <motion.span
                  className="mt-8 block"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  <Button
                    asChild
                    className="w-full transition-shadow duration-300 hover:shadow-lg hover:shadow-primary/20"
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    <Link href="/register">Get started</Link>
                  </Button>
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-b border-border bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Frequently asked questions
            </h2>
          </motion.div>
          <motion.div
            className="mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="w-full">
              {FAQ_ITEMS.map((item) => (
                <AccordionItem key={item.q} value={item.q}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-b from-slate-50 to-primary/5 py-24 sm:py-32">
        <motion.div
          className="mx-auto max-w-4xl rounded-2xl border border-primary/20 bg-white px-6 py-16 text-center shadow-large ring-1 ring-primary/5 sm:px-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
            Ready to ship with consistency?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Join teams that use NovaStack to build scalable SaaS products.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <CTAButton href="/register" variant="primary" size="lg">
              Get started for free
              <ArrowRight className="h-4 w-4" />
            </CTAButton>
            <CTAButton href="/dashboard/design-system" variant="outline" size="lg">
              Explore design system
            </CTAButton>
          </div>
        </motion.div>
      </section>

      <footer className="border-t border-border bg-slate-100/80 py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} NovaStack. Built for portfolio demonstration.
          </span>
          <div className="flex gap-6">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
