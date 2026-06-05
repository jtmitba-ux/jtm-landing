"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeUp, slideInRight } from "@/lib/animations";

// ── Types ─────────────────────────────────────────────────────────────────────

type TabId = "resumen" | "ventas" | "inventario" | "pacientes";

// ── Module-level constants ────────────────────────────────────────────────────

const TABS: { id: TabId; label: string }[] = [
  { id: "resumen", label: "Resumen" },
  { id: "ventas", label: "Ventas" },
  { id: "inventario", label: "Inventario" },
  { id: "pacientes", label: "Pacientes" },
];

// Bar chart: last 7 days (S/.)
const CHART_DATA = [32100, 27800, 41200, 35600, 38900, 44300, 48320];
const CHART_MAX = Math.max(...CHART_DATA);
const BAR_W = 24;
const BAR_GAP = 8;
const CHART_H = 52;
const SVG_W = CHART_DATA.length * (BAR_W + BAR_GAP) - BAR_GAP;

// Count-up targets — satisfaccion stored ×10 to avoid float stepping
const KPI_TARGETS = { ingresos: 48320, ordenes: 247, satisfaccion: 942 };

// ── Utility ───────────────────────────────────────────────────────────────────

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

function badgeClass(status: string): string {
  switch (status.toLowerCase()) {
    case "completado":
    case "activo":
    case "atendido":
      return "bg-green-500/15 text-green-400";
    case "pendiente":
    case "en espera":
      return "bg-yellow-500/15 text-yellow-400";
    case "crítico":
      return "bg-red-500/15 text-red-400";
    default:
      return "bg-white/10 text-white/60";
  }
}

function stockColor(stock: number, max: number): string {
  const pct = stock / max;
  if (pct < 0.2) return "bg-red-500";
  if (pct < 0.5) return "bg-yellow-500";
  return "bg-green-500";
}

// ── Shared sub-components (self-contained, not exported) ──────────────────────

function KpiCard({
  label,
  value,
  delta,
}: {
  label: string;
  value: string;
  delta: string;
}) {
  const positive = delta.startsWith("↑");
  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.04] p-3">
      <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/40 leading-none">
        {label}
      </p>
      <p className="mt-2 text-sm font-semibold tabular-nums text-white leading-none">
        {value}
      </p>
      <p
        className={`mt-1.5 text-[10px] font-medium leading-none ${
          positive ? "text-green-400" : "text-red-400"
        }`}
      >
        {delta}
      </p>
    </div>
  );
}

function Badge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${badgeClass(
        status
      )}`}
    >
      {status}
    </span>
  );
}

// ── Tab content components ────────────────────────────────────────────────────

function ResumenTab({
  ingresos,
  ordenes,
  satisfaccion,
}: {
  ingresos: number;
  ordenes: number;
  satisfaccion: number;
}) {
  const transactions = [
    { name: "Cliente 001", amount: "S/. 2,450", status: "completado" },
    { name: "Cliente 002", amount: "S/. 1,890", status: "pendiente" },
    { name: "Cliente 003", amount: "S/. 675", status: "completado" },
  ];

  return (
    <div className="space-y-3">
      {/* KPIs */}
      <div className="grid grid-cols-3 gap-2">
        <KpiCard
          label="Ingresos del mes"
          value={`S/. ${ingresos.toLocaleString("es-PE", { maximumFractionDigits: 0 })}`}
          delta="↑ 12.4%"
        />
        <KpiCard
          label="Órdenes activas"
          value={ordenes.toString()}
          delta="↑ 8.1%"
        />
        <KpiCard
          label="Satisfacción"
          value={`${(satisfaccion / 10).toFixed(1)}%`}
          delta="↑ 2.3%"
        />
      </div>

      {/* Mini bar chart */}
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 pb-3 pt-2.5">
        <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
          Últimos 7 días — Ingresos S/.
        </p>
        <svg
          width="100%"
          viewBox={`0 0 ${SVG_W} ${CHART_H}`}
          preserveAspectRatio="xMidYMid meet"
        >
          {CHART_DATA.map((val, i) => {
            const barH = Math.max(3, Math.round((val / CHART_MAX) * CHART_H));
            const isToday = i === CHART_DATA.length - 1;
            return (
              <rect
                key={i}
                x={i * (BAR_W + BAR_GAP)}
                y={CHART_H - barH}
                width={BAR_W}
                height={barH}
                rx={3}
                fill={
                  isToday
                    ? "rgba(255,255,255,0.38)"
                    : "rgba(255,255,255,0.09)"
                }
              />
            );
          })}
        </svg>
      </div>

      {/* Transactions */}
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03]">
        <p className="border-b border-white/[0.06] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
          Últimas transacciones
        </p>
        {transactions.map((tx, i) => (
          <div
            key={i}
            className="flex items-center justify-between border-b border-white/[0.05] px-3 py-2.5 last:border-0"
          >
            <span className="max-w-[140px] truncate text-xs text-white/65">
              {tx.name}
            </span>
            <div className="flex flex-shrink-0 items-center gap-2">
              <span className="tabular-nums text-xs font-medium text-white">
                {tx.amount}
              </span>
              <Badge status={tx.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function VentasTab() {
  const rows = [
    { cliente: "Cliente 001", producto: "JTM OS Pro", monto: "S/. 2,450", status: "activo" },
    { cliente: "Cliente 002", producto: "JTM WS Basic", monto: "S/. 890", status: "pendiente" },
    { cliente: "Cliente 003", producto: "JTM OS Basic", monto: "S/. 1,200", status: "activo" },
    { cliente: "Cliente 004", producto: "JTM Creators", monto: "S/. 450", status: "completado" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <KpiCard label="Ventas hoy" value="S/. 3,840" delta="↑ 5.2%" />
        <KpiCard label="Meta mensual" value="S/. 62,000" delta="↑ 0%" />
        <KpiCard label="Ticket prom." value="S/. 192" delta="↑ 3.1%" />
      </div>

      {/* Progress */}
      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
            Meta mensual alcanzada
          </p>
          <span className="text-xs font-semibold text-white">78%</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.08]">
          <div className="h-1.5 rounded-full bg-white/70" style={{ width: "78%" }} />
        </div>
        <p className="mt-1.5 text-[9px] text-white/30">
          S/. 48,320 de S/. 62,000
        </p>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/[0.08] bg-white/[0.03]">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-white/[0.08]">
              {["Cliente", "Producto", "Monto", "Estado"].map((h) => (
                <th
                  key={h}
                  className="px-3 py-2 text-left text-[9px] font-medium uppercase tracking-[0.18em] text-white/40"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-b border-white/[0.05] last:border-0">
                <td className="px-3 py-2.5 text-white/70">{row.cliente}</td>
                <td className="px-3 py-2.5 text-white/45">{row.producto}</td>
                <td className="tabular-nums px-3 py-2.5 text-white">{row.monto}</td>
                <td className="px-3 py-2.5">
                  <Badge status={row.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InventarioTab() {
  const items = [
    { name: "Hemograma completo", stock: 342, max: 400, unit: "uds" },
    { name: "Reactivo HbA1c", stock: 28, max: 150, unit: "uds" },
    { name: "Prueba PCR", stock: 96, max: 200, unit: "uds" },
    { name: "Kit serología", stock: 210, max: 300, unit: "uds" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <KpiCard label="Productos activos" value="148" delta="↑ 3.2%" />
        <KpiCard label="Stock crítico" value="12" delta="↑ 0%" />
        <KpiCard label="Valor total" value="S/. 284k" delta="↑ 6.8%" />
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03]">
        <p className="border-b border-white/[0.06] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
          Nivel de inventario
        </p>
        {items.map((item, i) => {
          const pct = Math.round((item.stock / item.max) * 100);
          return (
            <div
              key={i}
              className="border-b border-white/[0.05] px-3 py-2.5 last:border-0"
            >
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="max-w-[155px] truncate text-xs text-white/70">
                  {item.name}
                </span>
                <span className="flex-shrink-0 tabular-nums text-[10px] text-white/45">
                  {item.stock} {item.unit}
                </span>
              </div>
              <div className="h-1 rounded-full bg-white/[0.08]">
                <div
                  className={`h-1 rounded-full ${stockColor(item.stock, item.max)}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PacientesTab() {
  const citas = [
    { nombre: "Paciente A", hora: "09:30", medico: "Dr. García", estado: "atendido" },
    { nombre: "Paciente B", hora: "10:00", medico: "Dra. López", estado: "atendido" },
    { nombre: "Paciente C", hora: "10:30", medico: "Dr. García", estado: "en espera" },
    { nombre: "Paciente D", hora: "11:00", medico: "Dra. Ramírez", estado: "pendiente" },
  ];

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-3 gap-2">
        <KpiCard label="Citas hoy" value="34" delta="↑ 4.1%" />
        <KpiCard label="En espera" value="8" delta="↑ 0%" />
        <KpiCard label="Atendidos" value="26" delta="↑ 0%" />
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-white/[0.03]">
        <p className="border-b border-white/[0.06] px-3 py-2 text-[9px] font-medium uppercase tracking-[0.18em] text-white/40">
          Agenda del día
        </p>
        {citas.map((cita, i) => (
          <div
            key={i}
            className="flex items-center justify-between gap-2 border-b border-white/[0.05] px-3 py-2.5 last:border-0"
          >
            <div className="min-w-0">
              <p className="truncate text-xs font-medium text-white/80">
                {cita.nombre}
              </p>
              <p className="truncate text-[10px] text-white/40">{cita.medico}</p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-2">
              <span className="tabular-nums text-[10px] text-white/45">
                {cita.hora}
              </span>
              <Badge status={cita.estado} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function JTMOS() {
  const [activeTab, setActiveTab] = useState<TabId>("resumen");
  const [currentDate, setCurrentDate] = useState("");
  const [kpiValues, setKpiValues] = useState({
    ingresos: 0,
    ordenes: 0,
    satisfaccion: 0,
  });

  const dashboardRef = useRef<HTMLDivElement>(null);
  const hasAnimatedRef = useRef(false);

  // Hydrate date on client to avoid SSR mismatch
  useEffect(() => {
    setCurrentDate(
      new Date().toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    );
  }, []);

  // Count-up animation — fires once when dashboard enters viewport
  useEffect(() => {
    const el = dashboardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const duration = 1400;
          const startTime = performance.now();

          const tick = (now: number) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutQuart(progress);

            setKpiValues({
              ingresos: Math.round(KPI_TARGETS.ingresos * eased),
              ordenes: Math.round(KPI_TARGETS.ordenes * eased),
              satisfaccion: Math.round(KPI_TARGETS.satisfaccion * eased),
            });

            if (progress < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="jtm-os"
      className="relative min-h-screen flex items-center px-6 py-28 bg-black"
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,#0A1628_0%,#000000_45%)] opacity-80"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-2">
        {/* ── Left: text (unchanged) ── */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
        >
          <p className="mb-6 text-sm tracking-[0.35em] text-white/40 uppercase">
            JTM OS
          </p>
          <h2 className="text-5xl font-semibold tracking-tight md:text-8xl">
            Sistemas operativos inteligentes para empresas.
          </h2>
          <p className="mt-8 text-lg leading-relaxed text-white/60 md:text-2xl">
            Sistemas operativos empresariales diseñados para conectar ventas,
            inventario, facturación, reportes, usuarios, permisos, módulos
            internos y decisiones estratégicas en una sola plataforma.
          </p>
          <a
            href="#plans"
            className="mt-10 inline-flex rounded-full bg-white px-8 py-4 text-sm font-medium text-black transition-colors duration-200 hover:bg-white/90"
          >
            Ver planes
          </a>
        </motion.div>

        {/* ── Right: interactive dashboard ── */}
        <motion.div
          ref={dashboardRef}
          variants={slideInRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#0A1628] shadow-[0_32px_80px_rgba(0,0,0,0.75)]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
            <div className="flex items-center gap-3">
              {/* macOS-style window buttons */}
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <span className="text-xs font-semibold tracking-wider text-white/60">
                JTM OS
              </span>
            </div>

            <div className="flex items-center gap-3">
              {currentDate && (
                <span className="text-[10px] text-white/25">{currentDate}</span>
              )}
              {/* Pulsing live indicator */}
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
                </span>
                <span className="text-[10px] font-medium text-green-400">
                  En vivo
                </span>
              </div>
            </div>
          </div>

          {/* Tab navigation */}
          <div className="flex gap-1 overflow-x-auto border-b border-white/[0.08] px-3 py-2">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 rounded-md px-3 py-1.5 text-[11px] font-medium transition-colors duration-150 ${
                  activeTab === tab.id
                    ? "bg-white/10 text-white"
                    : "text-white/40 hover:text-white/65"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab content with fade transition */}
          <div className="p-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              >
                {activeTab === "resumen" && (
                  <ResumenTab
                    ingresos={kpiValues.ingresos}
                    ordenes={kpiValues.ordenes}
                    satisfaccion={kpiValues.satisfaccion}
                  />
                )}
                {activeTab === "ventas" && <VentasTab />}
                {activeTab === "inventario" && <InventarioTab />}
                {activeTab === "pacientes" && <PacientesTab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
