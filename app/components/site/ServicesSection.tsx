"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/app/components/site/Reveal";
import { services } from "@/app/components/site/site-data";

export function ServicesSection() {
    const renderServiceVisual = (index: number) => {
        if (index === 0) {
            return (
                <>
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-[11px] uppercase tracking-[0.14em] text-white/48">Flujo operativo</span>
                        <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] text-white/60">Activo</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[
                            "Captura",
                            "Validacion",
                            "Clasificacion",
                            "Accion",
                            "Control",
                            "Reporte",
                        ].map((step) => (
                            <div
                                key={step}
                                className="flex h-9 items-center rounded-md border border-white/10 bg-white/[0.03] px-2.5 text-[11px] text-white/66"
                            >
                                {step}
                            </div>
                        ))}
                    </div>
                </>
            );
        }

        if (index === 1) {
            return (
                <svg viewBox="0 0 300 90" className="h-20 w-full text-[#6C63FF]/70" fill="none">
                    <circle cx="24" cy="45" r="5" fill="currentColor" />
                    <circle cx="105" cy="25" r="5" fill="currentColor" />
                    <circle cx="105" cy="65" r="5" fill="currentColor" />
                    <circle cx="190" cy="45" r="5" fill="currentColor" />
                    <circle cx="276" cy="45" r="5" fill="currentColor" />
                    <path d="M24 45H105M105 25V65M105 45H190M190 45H276" stroke="currentColor" strokeWidth="1.5" />
                </svg>
            );
        }

        if (index === 2) {
            return (
                <div className="space-y-2">
                    <div className="h-2 rounded-full bg-white/10">
                        <div className="h-full w-[78%] rounded-full bg-[#6C63FF]" />
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                        <div className="h-full w-[55%] rounded-full bg-[#6C63FF]/85" />
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                        <div className="h-full w-[68%] rounded-full bg-[#6C63FF]/70" />
                    </div>
                </div>
            );
        }

        if (index === 3) {
            return (
                <div className="space-y-2">
                    {[42, 78, 64].map((bar, barIndex) => (
                        <div key={barIndex} className="h-2 rounded-full bg-white/10">
                            <div className="h-full rounded-full bg-[#6C63FF]" style={{ width: `${bar}%` }} />
                        </div>
                    ))}
                </div>
            );
        }

        return (
            <>
                <div className="grid grid-cols-3 gap-2">
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-[11px] text-white/65">Plan</div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-[11px] text-white/65">Build</div>
                    <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2 text-[11px] text-white/65">Growth</div>
                </div>
                <svg viewBox="0 0 300 84" className="mt-3 h-14 w-full text-[#6C63FF]/75" fill="none">
                    <path d="M20 62C54 40 92 58 126 36C160 14 196 30 232 18C254 10 268 12 282 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    <circle cx="20" cy="62" r="3.5" fill="currentColor" />
                    <circle cx="126" cy="36" r="3.5" fill="currentColor" />
                    <circle cx="232" cy="18" r="3.5" fill="currentColor" />
                </svg>
            </>
        );
    };

    return (
        <section id="servicios" className="atlas-section scroll-mt-28">
            <div className="atlas-container">
                <Reveal>
                    <span className="atlas-label">Lo que hacemos</span>
                    <h2 className="atlas-heading mt-4 text-3xl font-semibold sm:text-4xl">
                        Servicios diseñados para resolver necesidades comerciales y operativas
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                        Cada servicio combina estrategia, implementacion y tecnologia para que tu empresa avance con direccion.
                    </p>
                </Reveal>

                <div className="mt-10 grid gap-4 lg:auto-rows-[minmax(220px,auto)] lg:grid-cols-12">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const classes =
                            index === 0
                                ? "lg:col-span-7 lg:row-span-2"
                                : index === 1 || index === 2
                                    ? "lg:col-span-5"
                                    : "lg:col-span-6";

                        return (
                            <Reveal key={service.title} className={classes} delay={index * 0.05}>
                                <motion.article
                                    whileHover={{ y: -4, scale: 1.01 }}
                                    transition={{ duration: 0.2 }}
                                    className="glass-card glass-card-hover min-h-[220px] rounded-3xl border p-5"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#6C63FF]/40 bg-[#6C63FF]/10">
                                            <Icon className="h-5 w-5 text-[#6C63FF]" />
                                        </div>
                                        <span className="text-xs uppercase tracking-[0.2em] text-white/55">{service.hint}</span>
                                    </div>

                                    <h3 className="atlas-heading mt-4 text-[1.65rem] leading-[1.12] font-semibold sm:text-[1.8rem]">
                                        {service.title}
                                    </h3>
                                    <p className="mt-2.5 max-w-xl text-[0.95rem] leading-6 text-white/68">
                                        {service.description}
                                    </p>

                                    <div className="mt-4 rounded-xl border border-white/10 bg-black/25 p-3">
                                        {renderServiceVisual(index)}
                                    </div>
                                </motion.article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
