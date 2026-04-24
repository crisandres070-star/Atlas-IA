"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import type { CSSProperties } from "react";

const heroFadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.55, ease: "easeOut" as const },
};

const heroMetrics = [
    { label: "Proyectos IA", value: "+30" },
    { label: "Tiempo de carga", value: "<1.2s" },
    { label: "Satisfaccion", value: "98%" },
];

export function Hero() {
    return (
        <section id="inicio" className="relative overflow-hidden bg-[#020617] pt-28 sm:pt-32">
            <div className="pointer-events-none absolute inset-0 opacity-60">
                <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(99,102,241,0.22),transparent_70%)]" />
                <div className="absolute -top-32 right-[-12rem] h-96 w-96 rounded-full bg-[#3b82f6]/10 blur-[120px]" />
            </div>

            <div className="atlas-container atlas-section relative">
                <motion.div {...heroFadeUp} className="mx-auto max-w-4xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs tracking-[0.16em] text-white/70 uppercase">
                        <Sparkles className="h-3.5 w-3.5 text-indigo-300" />
                        Atlas IA
                    </span>

                    <h1
                        className="mt-6 text-5xl font-semibold tracking-tight sm:text-6xl lg:text-7xl"
                        style={
                            {
                                backgroundImage: "linear-gradient(180deg, #f8fafc 0%, #cbd5e1 52%, #1f2937 100%)",
                                WebkitBackgroundClip: "text",
                                color: "transparent",
                            } as CSSProperties
                        }
                    >
                        Hero
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        Disenamos productos digitales y automatizaciones con IA para equipos que necesitan velocidad,
                        claridad y ejecucion real.
                    </p>

                    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <a
                            href="#servicios"
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-300/25 bg-indigo-400/15 px-6 py-3 text-sm font-medium text-white transition hover:bg-indigo-400/25"
                        >
                            Ver servicios
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href="#contacto"
                            className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white/85 transition hover:bg-white/[0.08]"
                        >
                            Cotizar proyecto
                        </a>
                    </div>
                </motion.div>

                <motion.div
                    {...heroFadeUp}
                    transition={{ ...heroFadeUp.transition, delay: 0.1 }}
                    className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3"
                >
                    {heroMetrics.map((metric) => (
                        <article
                            key={metric.label}
                            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg"
                        >
                            <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">{metric.label}</p>
                            <p className="mt-3 text-2xl font-semibold text-slate-100">{metric.value}</p>
                        </article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
