"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { Reveal } from "@/app/components/site/Reveal";
import { processSteps } from "@/app/components/site/site-data";

export function ProcessSection() {
    const containerRef = useRef<HTMLElement | null>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start 80%", "end 40%"],
    });
    const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

    return (
        <section id="proceso" ref={containerRef} className="atlas-section scroll-mt-28">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">
                        Proceso claro, decisiones informadas y ejecucion ordenada
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                        Trabajamos por etapas para que sepas que se construye, por que se construye y como aporta al negocio.
                    </p>
                </Reveal>

                <div className="relative mt-10">
                    <div className="absolute left-0 right-0 top-8 hidden h-px bg-white/10 lg:block" />
                    <motion.div
                        style={{ scaleX: lineScale, transformOrigin: "left" }}
                        className="absolute left-0 right-0 top-8 hidden h-px bg-[#6C63FF] lg:block"
                    />

                    <div className="grid gap-4 lg:grid-cols-4">
                        {processSteps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <Reveal key={step.title} delay={index * 0.08}>
                                    <article className="glass-card glass-card-hover rounded-2xl border p-5 lg:pt-10">
                                        <p className="atlas-heading text-4xl leading-none font-semibold text-[#6C63FF]">
                                            {step.number}
                                        </p>
                                        <div className="mt-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#6C63FF]/40 bg-[#6C63FF]/10">
                                            <Icon className="h-5 w-5 text-[#6C63FF]" />
                                        </div>
                                        <h3 className="atlas-heading mt-4 text-xl font-semibold">{step.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-white/68">{step.description}</p>
                                    </article>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
