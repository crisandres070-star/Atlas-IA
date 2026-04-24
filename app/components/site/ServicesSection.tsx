"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

import { services } from "@/app/components/site/site-data";

export function ServicesSection() {
    const gridRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<number | null>(null);

    const onGridMove = (event: React.MouseEvent<HTMLDivElement>) => {
        if (!gridRef.current) return;
        const rect = gridRef.current.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        if (frameRef.current) {
            cancelAnimationFrame(frameRef.current);
        }

        frameRef.current = requestAnimationFrame(() => {
            gridRef.current?.style.setProperty("--spot-x", `${x}px`);
            gridRef.current?.style.setProperty("--spot-y", `${y}px`);
        });
    };

    return (
        <section id="servicios" className="atlas-section scroll-mt-28 bg-[#020617]">
            <div className="atlas-container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                >
                    <span className="text-xs tracking-[0.16em] text-slate-400 uppercase">Servicios Atlas IA</span>
                    <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                        Bento Grid para soluciones digitales con IA
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        Modular, escalable y listo para transformar operacion, producto y crecimiento en una sola capa visual limpia.
                    </p>
                </motion.div>

                <div
                    ref={gridRef}
                    onMouseMove={onGridMove}
                    className="relative mt-10 grid gap-4 lg:auto-rows-[minmax(220px,auto)] lg:grid-cols-12"
                    style={{
                        ["--spot-x" as string]: "50%",
                        ["--spot-y" as string]: "50%",
                    }}
                >
                    <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(360px_circle_at_var(--spot-x)_var(--spot-y),rgba(59,130,246,0.16),rgba(99,102,241,0.12)_35%,transparent_70%)] transition-opacity duration-200" />
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const classes =
                            index === 0
                                ? "lg:col-span-7 lg:row-span-2"
                                : index === 1 || index === 2
                                    ? "lg:col-span-5"
                                    : "lg:col-span-6";

                        return (
                            <motion.article
                                key={service.title}
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
                                whileHover={{ y: -5 }}
                                className={`group relative min-h-[220px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-lg ${classes}`}
                            >
                                <div className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(120%_120%_at_50%_0%,rgba(59,130,246,0.25),rgba(99,102,241,0.2)_40%,transparent_70%)]" />
                                <div className="relative z-10 flex h-full flex-col">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-indigo-200">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="text-[11px] tracking-[0.16em] text-slate-300/80 uppercase">
                                            {service.hint}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-100 sm:text-[1.8rem]">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-slate-300">{service.description}</p>

                                    <div className="mt-auto pt-6">
                                        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
