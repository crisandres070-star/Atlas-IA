"use client";

import { motion } from "framer-motion";

import { Reveal } from "@/app/components/site/Reveal";
import { ctaHighlights, whatsappUrl } from "@/app/components/site/site-data";

export function CtaSection() {
    return (
        <section className="atlas-section">
            <div className="atlas-container">
                <Reveal>
                    <article className="relative overflow-hidden rounded-[2rem] border border-[#6C63FF]/35 bg-[#6C63FF]/12 px-6 py-12 sm:px-10 sm:py-14">
                        <div className="absolute -left-12 -top-10 h-44 w-44 rounded-full bg-[#6C63FF]/20 blur-3xl" />
                        <div className="absolute -bottom-10 right-0 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

                        <div className="relative max-w-3xl">
                            <h2 className="atlas-heading text-3xl font-semibold leading-tight sm:text-5xl">
                                Convierte tu idea en una solucion digital util para tu negocio
                            </h2>
                            <p className="mt-4 max-w-xl text-sm leading-7 text-white/82 sm:text-base">
                                Te ayudamos a definir alcance, priorizar lo importante y ejecutar con foco en captacion,
                                operacion y crecimiento sostenible.
                            </p>

                            <div className="mt-8 flex flex-wrap gap-3">
                                <a href="#contacto" className="button-primary bg-white px-5 py-3 text-sm text-[#0b0b0f] hover:bg-white/95">
                                    Solicitar propuesta
                                </a>
                                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button-ghost border-white/30 px-5 py-3 text-sm">
                                    Hablar por WhatsApp
                                </a>
                            </div>
                        </div>

                        <div className="relative mt-8 flex flex-wrap gap-2">
                            {ctaHighlights.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <motion.span
                                        key={item.label}
                                        initial={{ opacity: 0, y: 8 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.04, duration: 0.3 }}
                                        className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/20 px-3 py-1.5 text-xs text-white/85"
                                    >
                                        <Icon className="h-3.5 w-3.5 text-white" />
                                        {item.label}
                                    </motion.span>
                                );
                            })}
                        </div>
                    </article>
                </Reveal>
            </div>
        </section>
    );
}
