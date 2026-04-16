"use client";

import { ArrowRight, BarChart3, Cpu, Sparkles, Wallet } from "lucide-react";
import { motion } from "framer-motion";
import { useMemo, useState } from "react";

import { Reveal } from "@/app/components/site/Reveal";
import { heroTech } from "@/app/components/site/site-data";

const randomMetrics = ["+12.4%", "1.2K", "98.7%", "34ms"];

export function Hero() {
    const [cursor, setCursor] = useState({ x: 50, y: 20 });
    const ticker = useMemo(() => [...heroTech, ...heroTech], []);

    return (
        <section
            id="inicio"
            className="spotlight-shell relative overflow-hidden pt-28 sm:pt-32"
            onMouseMove={(event) => {
                const rect = event.currentTarget.getBoundingClientRect();
                const x = ((event.clientX - rect.left) / rect.width) * 100;
                const y = ((event.clientY - rect.top) / rect.height) * 100;
                setCursor({ x, y });
            }}
            style={{
                ["--x" as string]: `${cursor.x}%`,
                ["--y" as string]: `${cursor.y}%`,
            }}
        >
            <div className="atlas-container atlas-section relative">
                <Reveal className="max-w-3xl">
                    <span className="atlas-label">Agencia tech · Chile 🇨🇱</span>
                    <h1 className="atlas-heading mt-5 max-w-3xl text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl sm:leading-[1.06] lg:text-6xl">
                        Desarrollamos soluciones digitales con IA, automatizacion y vision de negocio
                    </h1>
                    <p className="mt-5 max-w-xl text-sm leading-7 text-white/72 sm:text-base lg:text-lg">
                        Creamos webs, sistemas y soluciones tecnologicas pensadas para mejorar la operacion,
                        fortalecer la presencia digital y ayudar a crecer con una base solida.
                    </p>

                    <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                        <a href="#servicios" className="button-primary w-full justify-center px-6 py-3 text-sm sm:w-auto sm:text-base">
                            Ver soluciones
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a href="#contacto" className="button-ghost w-full justify-center px-6 py-3 text-sm sm:w-auto sm:text-base">
                            Cotizar proyecto
                        </a>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2 text-xs text-white/72 sm:text-sm">
                        <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5">
                            Enfoque comercial real
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5">
                            Soluciones a medida
                        </span>
                        <span className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5">
                            Implementacion remota en Chile y Latam
                        </span>
                    </div>
                </Reveal>

                <Reveal delay={0.1} className="mt-12">
                    <div className="glass-card rounded-[1.75rem] border p-4 sm:p-6">
                        <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
                            <div className="rounded-2xl border border-white/10 bg-[#0f0f12] p-4">
                                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                                    <p className="text-xs uppercase tracking-[0.2em] text-white/55">Atlas dashboard</p>
                                    <span className="inline-flex items-center gap-2 rounded-full border border-[#6C63FF]/40 bg-[#6C63FF]/12 px-2.5 py-1 text-[11px] text-white/90">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#6C63FF]" />
                                        Live
                                    </span>
                                </div>

                                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                                    {[BarChart3, Cpu, Wallet, Sparkles].map((Icon, index) => (
                                        <motion.article
                                            key={index}
                                            initial={{ opacity: 0, y: 16 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 0.4, delay: 0.08 * index }}
                                            className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
                                        >
                                            <Icon className="h-4 w-4 text-[#6C63FF]" />
                                            <p className="mt-3 atlas-heading text-xl font-semibold">{randomMetrics[index]}</p>
                                            <p className="text-sm text-white/60">Métrica en tiempo real</p>
                                        </motion.article>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-2xl border border-white/10 bg-[#0f0f12] p-4">
                                <p className="text-xs uppercase tracking-[0.2em] text-white/55">Automatizacion IA</p>
                                <div className="mt-4 space-y-3 text-sm text-white/75">
                                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                                        Trigger: nuevo lead desde formulario
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                                        IA: clasificacion por intencion de compra
                                    </div>
                                    <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                                        Action: CRM + alerta de ventas
                                    </div>
                                    <p className="typewriter mt-4 text-[#c8c5ff]">const conversionRate = leads / visitas</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>

                <Reveal delay={0.2} className="mt-10">
                    <div className="overflow-hidden rounded-full border border-white/10 py-3">
                        <div className="marquee-track gap-3 pr-3">
                            {ticker.map((tech, index) => (
                                <div
                                    key={`${tech}-${index}`}
                                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/55"
                                >
                                    {tech}
                                </div>
                            ))}
                        </div>
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
