"use client";

import { motion } from "framer-motion";
import { ArrowRight, BarChart3, CircleDollarSign, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const techLogos = ["Next.js", "React", "Node.js", "OpenAI", "Vercel", "Stripe"];
const monthLabels = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep"];
const heroLines = [
    "Diseñamos webs que convierten visitantes en clientes.",
    "Automatizamos procesos con IA para que escales sin contratar.",
    "Construimos software a medida con estándares globales.",
];

export function Hero() {
    const heroRef = useRef<HTMLElement>(null);
    const [lineIndex, setLineIndex] = useState(0);
    const [typedText, setTypedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current = heroLines[lineIndex];
        const speed = isDeleting ? 20 : 40;

        const timer = setTimeout(() => {
            if (!isDeleting) {
                const next = current.slice(0, typedText.length + 1);
                setTypedText(next);
                if (next === current) {
                    setTimeout(() => setIsDeleting(true), 2500);
                }
            } else {
                const next = current.slice(0, typedText.length - 1);
                setTypedText(next);
                if (next.length === 0) {
                    setIsDeleting(false);
                    setLineIndex((prev) => (prev + 1) % heroLines.length);
                }
            }
        }, speed);

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, lineIndex]);

    return (
        <section
            id="inicio"
            ref={heroRef}
            className="relative overflow-hidden pt-32 sm:pt-36"
            style={{ background: "transparent" }}
        >
            <div className="pointer-events-none absolute inset-0">
                <div className="aurora-blob aurora-blob-1" />
                <div className="aurora-blob aurora-blob-2" />
                <div className="aurora-blob aurora-blob-3" />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-[#0A0A0B]/60" />
            <div className="atlas-container relative">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto max-w-4xl text-center"
                >
                    <span className="atlas-label">Agencia tech · Chile</span>
                    <h1 className="atlas-heading mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[88px] lg:leading-[0.98]">
                        Construimos tu presencia digital <span className="hero-gradient-text">con IA</span>
                    </h1>
                    <p className="mx-auto mt-7 max-w-2xl text-base leading-7 text-white/70 sm:text-lg">
                        <span className="typewriter-caret">{typedText}</span>
                    </p>

                    <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <Link href="#servicios" className="button-primary rounded-xl px-6 py-3 text-sm">
                            Ver servicios <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link href="#portafolio" className="button-ghost rounded-xl px-6 py-3 text-sm">
                            Ver portafolio
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 26, scale: 0.98 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ type: "spring", stiffness: 70, damping: 14 }}
                    className="mx-auto mt-14 max-w-5xl"
                >
                    <div className="glass-card rounded-3xl p-4 sm:p-6">
                        <div className="grid gap-4 lg:grid-cols-12">
                            <div className="rounded-2xl border border-white/10 bg-[#0f0f12] p-5 lg:col-span-8">
                                <div className="mb-4 flex items-center justify-between">
                                    <p className="text-sm text-white/65">Dashboard Atlas Analytics</p>
                                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] text-emerald-300">
                                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                                        En vivo
                                    </span>
                                </div>
                                <div className="grid gap-4 sm:grid-cols-3">
                                    {["Conversion", "Sesiones", "Automations"].map((metric, i) => (
                                        <motion.div
                                            key={metric}
                                            initial={{ opacity: 0, y: 10 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.08 }}
                                            className="rounded-xl border border-white/10 bg-white/5 p-3"
                                        >
                                            <p className="text-xs text-white/55">{metric}</p>
                                            <p className="mt-1 text-lg font-semibold text-white">{i === 0 ? "+24.7%" : i === 1 ? "18.2k" : "74"}</p>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 p-3">
                                    <div className="flex h-24 items-end gap-2">
                                        {[24, 40, 35, 62, 74, 58, 82, 69, 88].map((h, i) => (
                                            <motion.span
                                                key={i}
                                                initial={{ height: 0 }}
                                                whileInView={{ height: `${h}%` }}
                                                viewport={{ once: true }}
                                                transition={{ delay: 0.2 + i * 0.05, duration: 0.5 }}
                                                className="block w-full rounded-md bg-[#6C63FF]/70"
                                            />
                                        ))}
                                    </div>
                                    <div className="mt-2 grid grid-cols-9 gap-2 text-center text-[10px] text-white/45">
                                        {monthLabels.map((month) => (
                                            <span key={month}>{month}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4 lg:col-span-4">
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <BarChart3 className="h-5 w-5 text-[#6C63FF]" />
                                    <p className="mt-3 text-sm text-white/65">Rendimiento</p>
                                    <p className="text-2xl font-semibold text-white">98.4%</p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <CircleDollarSign className="h-5 w-5 text-[#6C63FF]" />
                                    <p className="mt-3 text-sm text-white/65">CAC Optimizado</p>
                                    <p className="text-2xl font-semibold text-white">-32%</p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                                    <Sparkles className="h-5 w-5 text-[#6C63FF]" />
                                    <p className="mt-3 text-sm text-white/65">Automatizaciones</p>
                                    <p className="text-2xl font-semibold text-white">+1200</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <div className="mt-10 pb-16">
                    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/35">
                        {techLogos.map((logo) => (
                            <span key={logo} className="tracking-wide">
                                {logo}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
            <div
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: "200px",
                    background: "linear-gradient(to bottom, transparent, #060608)",
                    pointerEvents: "none",
                    zIndex: 1,
                }}
            />
        </section>
    );
}
