"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  CloudSun,
  Droplets,
  HeartPulse,
  LayoutDashboard,
  Map,
  Menu,
  MessageSquare,
  ScanSearch,
  Settings,
  Sprout,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  DASHBOARD_DATA_LABEL,
  DASHBOARD_DATASETS,
} from "@/lib/data/dashboard";
import type { DashboardTimeRange } from "@/types";
import { Container } from "@/components/layout";
import { Badge, DemoBadge, GlassCard } from "@/components/ui";

const TIME_RANGES: Array<{ key: DashboardTimeRange; label: string }> = [
  { key: "7d", label: "7 days" },
  { key: "30d", label: "30 days" },
  { key: "12m", label: "12 months" },
];

const METRIC_ICONS = {
  map: Map,
  sprout: Sprout,
  alert: AlertCircle,
  droplets: Droplets,
} as const;

const subscribeNoop = () => () => {};
const getClientToday = () =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date());
const getServerToday = () => "Today";

export function DashboardView() {
  const prefersReduced = useReducedMotion();
  const [range, setRange] = useState<DashboardTimeRange>("7d");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState<string>("overview");
  const todayText = useSyncExternalStore(
    subscribeNoop,
    getClientToday,
    getServerToday
  );

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  const dataset = DASHBOARD_DATASETS[range];

  const handleSectionJump = (id: string) => {
    setActiveAnchor(id);
    setDrawerOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  const renderSidebarNav = () => (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-6">
        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#526158]">
            Workspace Views
          </p>
          <ul className="mt-2 space-y-1">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "crop-health", label: "Crop Health", icon: HeartPulse },
              { id: "weather-summary", label: "Weather", icon: CloudSun },
              { id: "activity", label: "Activity", icon: Activity },
            ].map((item) => {
              const Icon = item.icon;
              const isCurrent = activeAnchor === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSectionJump(item.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      isCurrent
                        ? "bg-forest text-white"
                        : "text-charcoal hover:bg-offwhite"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#526158]">
            AI &amp; Diagnostic Tools
          </p>
          <ul className="mt-2 space-y-1">
            <li>
              <Link
                href="/disease-detection"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-offwhite"
              >
                <ScanSearch className="h-4 w-4 text-emerald" aria-hidden="true" />
                <span>Disease Detection</span>
              </Link>
            </li>
            <li>
              <Link
                href="/crop-recommendation"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-offwhite"
              >
                <Sprout className="h-4 w-4 text-emerald" aria-hidden="true" />
                <span>Crop Recommendation</span>
              </Link>
            </li>
            <li>
              <Link
                href="/assistant"
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-charcoal hover:bg-offwhite"
              >
                <MessageSquare className="h-4 w-4 text-emerald" aria-hidden="true" />
                <span>AI Assistant</span>
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#526158]">
            Configuration
          </p>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="mt-2 flex w-full cursor-not-allowed items-center justify-between rounded-xl border border-dashed border-[#dce4da] bg-offwhite/60 px-3 py-2.5 text-sm font-medium text-[#526158] opacity-75"
          >
            <span className="flex items-center gap-3">
              <Settings className="h-4 w-4" aria-hidden="true" />
              Settings
            </span>
            <Badge tone="neutral">Coming soon</Badge>
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-[#dce4da] bg-offwhite p-3.5 text-xs text-[#526158]">
        <span className="font-semibold text-forest">{DASHBOARD_DATA_LABEL}</span>
        <p className="mt-1">
          Figures shown here are illustrative sample telemetry, not live field
          sensors.
        </p>
      </div>
    </div>
  );

  return (
    <Container className="py-8 sm:py-12">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar */}
        <aside
          aria-label="Dashboard navigation"
          className="hidden lg:col-span-3 lg:block"
        >
          <GlassCard className="sticky top-24 p-4">
            {renderSidebarNav()}
          </GlassCard>
        </aside>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {drawerOpen ? (
            <div
              className="fixed inset-0 z-50 lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Dashboard navigation drawer"
            >
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setDrawerOpen(false)}
                className="fixed inset-0 bg-forest/45 backdrop-blur-xs"
              />
              <motion.div
                initial={prefersReduced ? { opacity: 1 } : { x: "-100%" }}
                animate={{ x: 0, opacity: 1 }}
                exit={prefersReduced ? { opacity: 0 } : { x: "-100%" }}
                transition={{ duration: prefersReduced ? 0 : 0.24 }}
                className="fixed top-0 bottom-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white p-5 shadow-2xl"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#dce4da] pb-3">
                  <span className="font-bold text-forest">Dashboard Menu</span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close dashboard menu"
                    className="rounded-lg p-1.5 text-charcoal hover:bg-offwhite"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="flex-1 overflow-y-auto">
                  {renderSidebarNav()}
                </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>

        {/* Main Workspace */}
        <div className="space-y-6 lg:col-span-9">
          {/* Header */}
          <GlassCard className="p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    aria-label="Open dashboard menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#dce4da] bg-offwhite text-forest lg:hidden"
                  >
                    <Menu className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <DemoBadge
                    status="Demo"
                    explanation={`${DASHBOARD_DATA_LABEL} — interactive preview of farm telemetry`}
                  />
                </div>
                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-forest sm:text-3xl">
                  Welcome back, Grower
                </h1>
                <p className="mt-1 text-sm text-[#526158]">
                  {todayText} · Viewing{" "}
                  <span className="font-medium text-charcoal">
                    {dataset.rangeLabel}
                  </span>
                </p>
              </div>

              {/* Time-range tabs */}
              <div
                role="tablist"
                aria-label="Select dashboard time range"
                className="inline-flex rounded-xl border border-[#dce4da] bg-offwhite p-1"
              >
                {TIME_RANGES.map((tab) => {
                  const selected = range === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setRange(tab.key)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                        selected
                          ? "bg-forest text-white shadow-xs"
                          : "text-[#435249] hover:text-forest"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </GlassCard>

          {/* Overview Metric Cards */}
          <section id="overview" aria-label="Overview metrics">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {dataset.metrics.map((metric) => {
                const Icon = METRIC_ICONS[metric.icon];
                return (
                  <GlassCard key={metric.id} className="p-5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#526158]">
                        {metric.label}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald/12 text-emerald">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-3 text-3xl font-extrabold text-forest">
                      {metric.value}
                      {metric.unit ? (
                        <span className="ml-0.5 text-lg font-bold text-emerald">
                          {metric.unit}
                        </span>
                      ) : null}
                    </p>
                    <p className="mt-1 text-xs text-[#526158]">{metric.detail}</p>
                  </GlassCard>
                );
              })}
            </div>
          </section>

          {/* Farm Statistics Charts */}
          <div className="grid gap-6 xl:grid-cols-2">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-forest">
                    Sample Yield &amp; Moisture Trend
                  </h2>
                  <p className="text-xs text-[#526158]">
                    {DASHBOARD_DATA_LABEL} · Index score ({dataset.rangeLabel})
                  </p>
                </div>
                <Badge tone="lime">{DASHBOARD_DATA_LABEL}</Badge>
              </div>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={dataset.yieldTrend}
                    margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
                  >
                    <defs>
                      <linearGradient id="yieldFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#059669" stopOpacity={0.35} />
                        <stop offset="95%" stopColor="#059669" stopOpacity={0.02} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dce4da" />
                    <XAxis
                      dataKey="period"
                      tick={{ fill: "#526158", fontSize: 12 }}
                    />
                    <YAxis
                      domain={[40, 100]}
                      tick={{ fill: "#526158", fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderColor: "#dce4da",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="indexScore"
                      name="Sample Vigour Index"
                      stroke="#059669"
                      strokeWidth={2.5}
                      fill="url(#yieldFill)"
                      animationDuration={800}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-forest">
                    Soil Moisture by Field
                  </h2>
                  <p className="text-xs text-[#526158]">
                    {DASHBOARD_DATA_LABEL} · Current (%) vs target (%)
                  </p>
                </div>
                <Badge tone="neutral">{dataset.rangeLabel}</Badge>
              </div>
              <div className="mt-4 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={dataset.soilMoistureByField}
                    margin={{ top: 10, right: 12, left: -16, bottom: 4 }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#dce4da"
                      vertical={false}
                    />
                    <XAxis
                      dataKey="field"
                      tick={{ fill: "#1F2622", fontSize: 11 }}
                    />
                    <YAxis
                      domain={[0, 100]}
                      tick={{ fill: "#526158", fontSize: 12 }}
                      unit="%"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderColor: "#dce4da",
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar
                      dataKey="moisturePercent"
                      name="Moisture (%)"
                      fill="#059669"
                      radius={[8, 8, 0, 0]}
                      animationDuration={800}
                    />
                    <Bar
                      dataKey="targetPercent"
                      name="Target (%)"
                      fill="#A3E635"
                      radius={[8, 8, 0, 0]}
                      animationDuration={800}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>

          {/* Crop Health Donut + Weather Summary */}
          <div className="grid gap-6 lg:grid-cols-12">
            <GlassCard id="crop-health" className="p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-forest">
                    Crop Health Overview
                  </h2>
                  <p className="text-xs text-[#526158]">
                    {DASHBOARD_DATA_LABEL} · Field blocks by status
                  </p>
                </div>
                <Badge tone="lime">{DASHBOARD_DATA_LABEL}</Badge>
              </div>

              <div className="mt-4 grid items-center gap-4 sm:grid-cols-2">
                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={dataset.cropHealth}
                        dataKey="count"
                        nameKey="name"
                        innerRadius={52}
                        outerRadius={80}
                        paddingAngle={4}
                        animationDuration={800}
                      >
                        {dataset.cropHealth.map((entry) => (
                          <Cell key={entry.name} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#ffffff",
                          borderColor: "#dce4da",
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <ul className="space-y-3" aria-label="Crop health legend">
                  {dataset.cropHealth.map((slice) => (
                    <li
                      key={slice.name}
                      className="flex items-center justify-between rounded-xl border border-[#dce4da] bg-offwhite/70 px-3.5 py-2.5 text-sm"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-charcoal">
                        <span
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: slice.color }}
                        />
                        {slice.name}
                      </span>
                      <span className="font-bold text-forest">
                        {slice.count} {slice.count === 1 ? "block" : "blocks"}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>

            <GlassCard
              id="weather-summary"
              variant="dark"
              className="flex flex-col justify-between p-6 lg:col-span-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="lime">Weather Summary</Badge>
                  <CloudSun className="h-6 w-6 text-lime" aria-hidden="true" />
                </div>
                <h2 className="mt-4 text-xl font-bold">
                  Regional Forecast Ready
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Review 7-day outlooks, wind direction, and 48-hour rainfall
                  windows before scheduling irrigation or foliar spraying.
                </p>
                <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm">
                  <div>
                    <p className="text-xs text-white/70">Sample Window</p>
                    <p className="font-bold">18°C – 26°C</p>
                  </div>
                  <div>
                    <p className="text-xs text-white/70">Rain Outlook</p>
                    <p className="font-bold text-lime">Low–Moderate</p>
                  </div>
                </div>
              </div>

              <Link
                href="/weather"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-lime px-4 py-2.5 text-sm font-semibold text-charcoal transition hover:brightness-95"
              >
                Open Weather Intelligence
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </GlassCard>
          </div>

          {/* Recent Activities Timeline */}
          <GlassCard id="activity" className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold text-forest">
                  Recent Farm Activities
                </h2>
                <p className="text-xs text-[#526158]">
                  {DASHBOARD_DATA_LABEL} · Logged field checks &amp; irrigation
                </p>
              </div>
              <Badge tone="neutral">{dataset.rangeLabel}</Badge>
            </div>

            <ol className="relative mt-5 space-y-4 border-l-2 border-[#dce4da] pl-5">
              {dataset.activities.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={prefersReduced ? undefined : { opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.06 }}
                  className="relative rounded-xl border border-[#dce4da] bg-offwhite/60 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-[27px] top-5 h-3 w-3 rounded-full border-2 border-white bg-emerald"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-forest">
                      {item.title}
                    </span>
                    <Badge tone="emerald">{item.category}</Badge>
                  </div>
                  <p className="mt-1 text-xs text-[#526158]">
                    {item.field} · {item.timestamp}
                  </p>
                </motion.li>
              ))}
            </ol>
          </GlassCard>
        </div>
      </div>
    </Container>
  );
}
