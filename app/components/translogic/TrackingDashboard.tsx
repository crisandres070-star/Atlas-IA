"use client";

import { motion } from "framer-motion";
import { Activity, MapPinned, Navigation } from "lucide-react";

import { kpiMetrics } from "@/app/components/translogic/data";

const routeNodes = [
    { id: "A", cx: "18%", cy: "42%", color: "#34d399", shadow: "rgba(52,211,153,0.9)", label: "Antofagasta" },
    { id: "B", cx: "38%", cy: "55%", color: "#818cf8", shadow: "rgba(129,140,248,0.9)", label: "La Serena" },
    { id: "C", cx: "55%", cy: "30%", color: "#38bdf8", shadow: "rgba(56,189,248,0.9)", label: "Santiago" },
    { id: "D", cx: "72%", cy: "60%", color: "#f59e0b", shadow: "rgba(245,158,11,0.8)", label: "Concepcion" },
    { id: "E", cx: "82%", cy: "40%", color: "#34d399", shadow: "rgba(52,211,153,0.9)", label: "Puerto Montt" },
];

export function TrackingDashboard() {
    return (
        <section id="seguimiento" className="bg-[#020617] py-24">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
                >
                    <div>
                        <span className="text-xs tracking-[0.16em] text-slate-400 uppercase">Panel de control</span>
                        <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                            Seguimiento Operativo en Tiempo Real
                        </h2>
                        <p className="mt-3 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                            Dashboard unificado para monitorear rutas, tiempos y estado de carga con visibilidad total.
                        </p>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        Datos en vivo
                    </span>
                </motion.div>

                <div className="mt-10 grid gap-4 lg:grid-cols-12">
                    <motion.article
                        initial={{ opacity: 0, y: 22 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg lg:col-span-8"
                    >
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-slate-300">
                                <MapPinned className="h-4 w-4 text-indigo-300" />
                                <span className="text-xs tracking-[0.14em] uppercase">Mapa de seguimiento · Chile</span>
                            </div>
                            <div className="flex gap-3 text-xs text-slate-400">
                                <span className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-emerald-400" /> Activo
                                </span>
                                <span className="flex items-center gap-1.5">
                                    <span className="h-2 w-2 rounded-full bg-amber-400" /> En ruta
                                </span>
                            </div>
                        </div>

                        {/* SVG map placeholder */}
                        <div className="relative mt-5 h-[300px] overflow-hidden rounded-2xl border border-white/10 bg-slate-950/70">
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.07)_1px,transparent_1px)] bg-[size:40px_40px]" />
                            <svg
                                viewBox="0 0 100 100"
                                preserveAspectRatio="none"
                                className="absolute inset-0 h-full w-full"
                                aria-hidden="true"
                            >
                                {/* Route path */}
                                <polyline
                                    points="18,42 38,55 55,30 72,60 82,40"
                                    fill="none"
                                    stroke="rgba(99,102,241,0.45)"
                                    strokeWidth="0.6"
                                    strokeDasharray="2 1"
                                />
                                {/* Nodes */}
                                {routeNodes.map((node) => (
                                    <circle
                                        key={node.id}
                                        cx={node.cx}
                                        cy={node.cy}
                                        r="1.4"
                                        fill={node.color}
                                    />
                                ))}
                            </svg>

                            {/* Floating label for active truck */}
                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                                className="absolute"
                                style={{ left: "52%", top: "26%" }}
                            >
                                <div className="flex items-center gap-1 rounded-lg border border-white/15 bg-slate-900/90 px-2 py-1 text-[10px] text-slate-200 backdrop-blur-sm">
                                    <Navigation className="h-3 w-3 text-indigo-300" />
                                    TL-4821
                                </div>
                            </motion.div>

                            {/* City labels */}
                            {routeNodes.map((node) => (
                                <div
                                    key={`label-${node.id}`}
                                    className="absolute"
                                    style={{
                                        left: node.cx,
                                        top: `calc(${node.cy} + 18px)`,
                                        transform: "translateX(-50%)",
                                    }}
                                >
                                    <span
                                        className="text-[9px] text-slate-400"
                                        style={{ filter: `drop-shadow(0 0 8px ${node.shadow})` }}
                                    >
                                        {node.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </motion.article>

                    <div className="grid gap-4 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1">
                        {kpiMetrics.map((metric, index) => (
                            <motion.article
                                key={metric.label}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
                                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-xs tracking-[0.14em] text-slate-400 uppercase">{metric.label}</span>
                                    <Activity className="h-4 w-4 text-indigo-300" />
                                </div>
                                <div>
                                    <p className="mt-4 font-display text-3xl font-semibold text-slate-100">{metric.value}</p>
                                    <p className="mt-1 text-sm text-emerald-300">{metric.delta}</p>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
