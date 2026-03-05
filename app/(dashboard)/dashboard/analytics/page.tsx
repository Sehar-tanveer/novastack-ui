"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { PageTransition } from "@/components/layout/page-transition";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const AREA_DATA = [
  { name: "Jan", value: 4000 },
  { name: "Feb", value: 3000 },
  { name: "Mar", value: 5000 },
  { name: "Apr", value: 2780 },
  { name: "May", value: 4890 },
  { name: "Jun", value: 6390 },
];

const BAR_DATA = [
  { name: "Mon", uv: 4000 },
  { name: "Tue", uv: 3000 },
  { name: "Wed", uv: 2000 },
  { name: "Thu", uv: 2780 },
  { name: "Fri", uv: 1890 },
  { name: "Sat", uv: 2390 },
  { name: "Sun", uv: 3490 },
];

export default function AnalyticsPage() {
  const kpis = useMemo(
    () => [
      { label: "Total revenue", value: "$45,231", trend: "+12.5%" },
      { label: "Active users", value: "2,350", trend: "+8.2%" },
      { label: "Avg. session", value: "4m 32s", trend: "+2.1%" },
      { label: "Bounce rate", value: "42%", trend: "-1.2%" },
    ],
    []
  );

  return (
    <PageTransition>
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Analytics
          </h1>
          <p className="mt-1 text-muted-foreground">
            Monitor performance and key metrics.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.label}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {kpi.label}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p
                  className={`text-xs ${kpi.trend.startsWith("+") ? "text-emerald-600" : "text-destructive"}`}
                >
                  {kpi.trend} from last period
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Revenue trend</CardTitle>
              <p className="text-sm text-muted-foreground">
                Monthly revenue over time
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={AREA_DATA}>
                    <defs>
                      <linearGradient
                        id="fillValue"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor="hsl(var(--primary))"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid hsl(var(--border))",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      fill="url(#fillValue)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Weekly activity</CardTitle>
              <p className="text-sm text-muted-foreground">
                Sessions by day
              </p>
            </CardHeader>
            <CardContent>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={BAR_DATA}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis dataKey="name" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "var(--radius-lg)",
                        border: "1px solid hsl(var(--border))",
                      }}
                    />
                    <Bar
                      dataKey="uv"
                      fill="hsl(var(--primary))"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Insights</CardTitle>
            <p className="text-sm text-muted-foreground">
              Summary and recommendations
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm">
              Revenue is up 12.5% compared to last month. Top traffic sources
              are direct and organic search. Consider increasing spend on
              high-converting channels.
            </p>
            <p className="text-sm text-muted-foreground">
              Bounce rate decreased by 1.2%. Session duration improved. Continue
              monitoring conversion funnel for drop-off points.
            </p>
          </CardContent>
        </Card>
      </div>
    </PageTransition>
  );
}
