"use client";

import { motion } from "framer-motion";
import { Bot, Boxes, Code2, LayoutDashboard } from "lucide-react";
import { useCallback } from "react";
import { SectionReveal, SectionTitle } from "./atoms";

export function ServicesSection() {
    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;
        e.currentTarget.style.setProperty("--mx", `${x}px`);
        e.currentTarget.style.setProperty("--my", `${y}px`);
        e.currentTarget.style.setProperty("--mxp", `${xPercent}%`);
        e.currentTarget.style.setProperty("--myp", `${yPercent}%`);
    }, []);

    const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLElement>) => {
        e.currentTarget.style.removeProperty("--mx");
        e.currentTarget.style.removeProperty("--my");
        e.currentTarget.style.removeProperty("--mxp");
        e.currentTarget.style.removeProperty("--myp");
    }, []);

    return (
        <section id="servicios" className="atlas-section relative bg-transparent">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 50% 60% at 0% 50%, #6C63FF0D 0%, transparent 60%)",
                }}
            />
            <div className="atlas-container relative z-[1]">
                <SectionTitle
                    label="Lo que hacemos"
                    title="Servicios diseñados para escalar"
                    subtitle="Combinamos diseño, ingeniería y automatización para construir productos digitales que generan resultados."
                />

                <SectionReveal className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
                    <motion.article
                        whileHover={{ y: -4, scale: 1.01 }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="service-spotlight-card glass-card glass-card-hover rounded-2xl p-6 md:col-span-2 lg:col-span-7"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                                <LayoutDashboard className="h-5 w-5 text-[#6C63FF]" />
                            </div>
                            <h3 className="atlas-heading text-2xl text-white">Desarrollo Web</h3>
                        </div>
                        <p className="max-w-xl text-sm leading-7 text-white/65">
                            Sitios de alto impacto y plataformas robustas con experiencias modernas, performance superior y SEO técnico.
                        </p>
                        <div className="mt-6 rounded-xl border border-white/10 bg-[#111216] p-4">
                            <div className="mb-3 flex gap-1.5">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300/80" />
                            </div>
                            <div className="grid gap-3 sm:grid-cols-2">
                                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                                    <p className="text-xs text-white/60">Core Web Vitals</p>
                                    <p className="text-lg font-semibold text-white">98/100</p>
                                </div>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                                    <p className="text-xs text-white/60">Tiempo de carga</p>
                                    <p className="text-lg font-semibold text-white">0.8s</p>
                                </div>
                            </div>
                        </div>
                    </motion.article>

                    <motion.article
                        whileHover={{ y: -4, scale: 1.01 }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="service-spotlight-card glass-card glass-card-hover rounded-2xl p-6 lg:col-span-5"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                                <Bot className="h-5 w-5 text-[#6C63FF]" />
                            </div>
                            <h3 className="atlas-heading text-2xl text-white">Automatización con IA</h3>
                        </div>
                        <p className="text-sm leading-7 text-white/65">
                            Integraciones inteligentes entre herramientas, agentes y datos con flujos autónomos.
                        </p>
                        <svg viewBox="0 0 220 120" className="mt-6 h-28 w-full">
                            <g fill="none" stroke="#6C63FF" strokeWidth="1.5" opacity="0.9">
                                <path d="M20 60 L80 30 L140 56 L200 26" />
                                <path d="M20 60 L80 90 L140 56 L200 86" opacity="0.6" />
                            </g>
                            {[20, 80, 140, 200].map((x, i) => (
                                <motion.circle
                                    key={x}
                                    cx={x}
                                    cy={i % 2 === 0 ? 60 : i === 1 ? 30 : 26}
                                    r="5"
                                    fill="#6C63FF"
                                    animate={{ scale: [1, 1.3, 1] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                                />
                            ))}
                        </svg>
                    </motion.article>

                    <motion.article
                        whileHover={{ y: -4, scale: 1.01 }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="service-spotlight-card glass-card glass-card-hover rounded-2xl p-6 lg:col-span-5"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                                <Code2 className="h-5 w-5 text-[#6C63FF]" />
                            </div>
                            <h3 className="atlas-heading text-2xl text-white">Software Personalizado</h3>
                        </div>
                        <p className="text-sm leading-7 text-white/65">Sistemas internos y plataformas adaptadas a tu operación real.</p>
                        <div className="mt-6 rounded-xl border border-white/10 bg-[#0f1013] p-4 font-mono text-xs text-white/70">
                            <p className="typewriter">const build = await atlas.createSolution(clientNeed);</p>
                            <p className="mt-3 text-emerald-300">{"// deployed successfully"}</p>
                        </div>
                    </motion.article>

                    <motion.article
                        whileHover={{ y: -4, scale: 1.01 }}
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        className="service-spotlight-card glass-card glass-card-hover rounded-2xl p-6 md:col-span-2 lg:col-span-7"
                    >
                        <div className="mb-5 flex items-center gap-3">
                            <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                                <Boxes className="h-5 w-5 text-[#6C63FF]" />
                            </div>
                            <h3 className="atlas-heading text-2xl text-white">SaaS</h3>
                        </div>
                        <p className="text-sm leading-7 text-white/65">Construimos productos SaaS listos para vender, iterar y escalar.</p>
                        <div className="mt-6 grid grid-cols-3 gap-3">
                            {[
                                { k: "MRR", v: "$24.2K" },
                                { k: "Churn", v: "2.1%" },
                                { k: "NPS", v: "71" },
                            ].map((item) => (
                                <div key={item.k} className="rounded-lg border border-white/10 bg-white/5 p-3">
                                    <p className="text-xs text-white/55">{item.k}</p>
                                    <p className="text-lg font-semibold text-white">{item.v}</p>
                                </div>
                            ))}
                        </div>
                    </motion.article>
                </SectionReveal>
            </div>
        </section>
    );
}
