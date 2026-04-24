"use client";

import { ArrowRight, ShieldCheck, Zap, Globe2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const fadeUp = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 0.6, ease: "easeOut" as const },
};

const heroStats = [
    { icon: Globe2, label: "Cobertura", value: "12 regiones" },
    { icon: Zap, label: "Tiempo promedio", value: "24h despacho" },
    { icon: ShieldCheck, label: "Seguridad", value: "ISO 9001" },
];

export function HeroSection() {
    return (
        <section id="inicio" className="relative min-h-screen overflow-hidden bg-[#020617]">
            <Image
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=80"
                alt="Camion moderno en carretera"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/95 via-[#020617]/70 to-[#020617]/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-[#020617]/40" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_60%,rgba(99,102,241,0.18),transparent_50%)]" />

            <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center gap-16 px-4 pb-20 pt-28 sm:px-6 lg:px-8">
                <motion.div {...fadeUp} className="max-w-3xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs tracking-[0.18em] text-slate-300 uppercase backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Plataforma activa · TransLogic AI
                    </span>

                    <h1 className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-white sm:text-6xl lg:text-[5.5rem]">
                        Logistica Inteligente:{" "}
                        <span
                            style={{
                                backgroundImage: "linear-gradient(135deg, #e2e8f0 0%, #94a3b8 40%, #6366f1 100%)",
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                            }}
                        >
                            El Futuro de la Carga
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-7 text-slate-200 sm:text-lg">
                        Rutas optimizadas, trazabilidad total y control de temperatura en tiempo real para
                        operaciones de transporte corporativo que no admiten fallas.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a
                            href="#cotizacion"
                            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl border border-white/30 bg-slate-100 px-7 py-3.5 text-sm font-semibold text-slate-900"
                        >
                            <span className="pointer-events-none absolute -left-20 top-0 h-full w-16 rotate-12 bg-gradient-to-r from-transparent via-white/85 to-transparent transition-transform duration-700 group-hover:translate-x-[340px]" />
                            Cotizar Envio
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href="#seguimiento"
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-medium text-slate-200 backdrop-blur-sm hover:bg-white/10"
                        >
                            Ver dashboard
                        </a>
                    </div>
                </motion.div>

                {/* Stats strip */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
                    className="grid max-w-3xl grid-cols-3 overflow-hidden rounded-2xl border border-white/10 backdrop-blur-lg"
                >
                    {heroStats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div
                                key={stat.label}
                                className={`flex flex-col gap-1.5 p-4 sm:p-5 ${index < heroStats.length - 1 ? "border-r border-white/10" : ""
                                    } bg-white/5`}
                            >
                                <Icon className="h-4 w-4 text-indigo-300" />
                                <p className="text-base font-semibold text-slate-100 sm:text-lg">{stat.value}</p>
                                <p className="text-xs text-slate-400">{stat.label}</p>
                            </div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
