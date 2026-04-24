"use client";

import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Compass, Paintbrush2, Rocket, Wrench } from "lucide-react";
import { useRef, useState } from "react";
import { SectionTitle } from "./atoms";
import { processSteps } from "./content";

const icons = [Compass, Paintbrush2, Wrench, Rocket];

export function ProcessSection() {
    const ref = useRef<HTMLElement>(null);
    const [activeStep, setActiveStep] = useState(0);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start 80%", "end 20%"],
    });
    const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (latest < 0.25) setActiveStep(0);
        else if (latest < 0.5) setActiveStep(1);
        else if (latest < 0.75) setActiveStep(2);
        else setActiveStep(3);
    });

    return (
        <section id="proceso" ref={ref} className="atlas-section">
            <div className="atlas-container">
                <SectionTitle
                    label="Proceso"
                    title="Como trabajamos"
                    subtitle="Un framework de ejecución claro para pasar de idea a producto en producción sin fricción."
                />

                <div className="relative mt-14">
                    <svg
                        className="absolute left-0 top-5 hidden h-14 w-full lg:block"
                        viewBox="0 0 1200 100"
                        fill="none"
                        preserveAspectRatio="none"
                    >
                        <path
                            d="M120 50 C 260 50, 340 50, 480 50 C 620 50, 700 50, 840 50 C 980 50, 1040 50, 1080 50"
                            stroke="rgba(255,255,255,0.12)"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <motion.path
                            d="M120 50 C 260 50, 340 50, 480 50 C 620 50, 700 50, 840 50 C 980 50, 1040 50, 1080 50"
                            stroke="#6C63FF"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            style={{ pathLength }}
                        />
                    </svg>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {processSteps.map((step, idx) => {
                            const Icon = icons[idx];
                            return (
                                <motion.article
                                    key={step.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.1 }}
                                    transition={{ delay: idx * 0.12, type: "spring", stiffness: 80, damping: 14 }}
                                    className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                                >
                                    <span
                                        className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#6C63FF]/45 font-display text-xl font-bold text-[#6C63FF]"
                                        style={{
                                            animation: "pulse-step 2.6s ease-in-out infinite",
                                            boxShadow:
                                                activeStep === idx
                                                    ? "0 0 20px rgba(108,99,255,0.5), inset 0 0 20px rgba(108,99,255,0.2)"
                                                    : "none",
                                        }}
                                    >
                                        {step.number}
                                    </span>
                                    <Icon className="mt-3 h-5 w-5 text-white/80" />
                                    <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-7 text-white/65">{step.description}</p>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
