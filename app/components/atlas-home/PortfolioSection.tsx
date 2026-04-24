"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, TrendingUp } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { SectionTitle } from "./atoms";
import { portfolioItems } from "./content";

const scrollToContact = () =>
    document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" });

function PortfolioCard({ item }: { item: (typeof portfolioItems)[number] }) {
    const ref = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"],
    });
    const y = useTransform(scrollYProgress, [0, 1], [-30, 30]);

    return (
        <motion.article
            ref={ref}
            whileHover={{ scale: 1.01 }}
            onClick={scrollToContact}
            className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]"
        >
            <div className="grid gap-0 lg:grid-cols-12">
                <div className="relative min-h-[240px] overflow-hidden lg:col-span-6">
                    <motion.div className="absolute inset-0" style={{ y }}>
                        <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    </motion.div>
                    <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
                </div>

                <div className="p-6 lg:col-span-6 lg:p-8">
                    <h3 className="atlas-heading text-2xl text-white">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/65">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {item.tech.map((tech) => (
                            <span key={tech} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-white/70">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#6C63FF]">
                        <motion.span animate={{ y: [0, -2, 0] }} transition={{ duration: 1, repeat: Infinity }}>
                            <TrendingUp className="h-4 w-4" />
                        </motion.span>
                        {item.result}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-sm text-white/85 transition-colors group-hover:border-[#6C63FF]/60 group-hover:bg-[#6C63FF]/10 group-hover:text-white">
                        Ver caso <ArrowUpRight className="h-4 w-4" />
                    </div>
                </div>
            </div>
            {/* Overlay hover */}
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-[rgba(10,10,11,0.55)] backdrop-blur-[2px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-[#6C63FF]/50 bg-[#6C63FF]/15 px-5 py-2.5 text-sm font-medium text-white">
                        Hablar sobre este proyecto
                        <ArrowUpRight className="h-4 w-4" />
                    </span>
                </div>
            </div>
        </motion.article>
    );
}

export function PortfolioSection() {
    return (
        <section id="portafolio" className="atlas-section">
            <div className="atlas-container">
                <SectionTitle
                    label="Portafolio"
                    title="Proyectos que generan resultados"
                    subtitle="Casos seleccionados donde combinamos producto, ingeniería y automatización para acelerar crecimiento."
                />

                <div className="mt-12 space-y-6">
                    {portfolioItems.map((item) => (
                        <PortfolioCard key={item.title} item={item} />
                    ))}
                </div>

                <p className="mt-8 text-center text-sm text-white/60">Quieres ver mas? Escribenos.</p>
            </div>
        </section>
    );
}
