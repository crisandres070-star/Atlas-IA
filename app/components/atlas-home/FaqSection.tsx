"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionTitle } from "./atoms";
import { faqItems } from "./content";

export function FaqSection() {
    const [open, setOpen] = useState<number>(0);

    return (
        <section className="atlas-section">
            <div className="atlas-container">
                <SectionTitle
                    label="FAQ"
                    title="Preguntas frecuentes"
                    subtitle="Resolvemos las dudas mas comunes antes de iniciar un proyecto."
                />

                <div className="mx-auto mt-12 max-w-3xl space-y-3">
                    {faqItems.map((item, idx) => {
                        const isOpen = open === idx;
                        return (
                            <article key={item.q} className="rounded-xl border border-white/10 bg-white/[0.03]">
                                <button
                                    onClick={() => setOpen(isOpen ? -1 : idx)}
                                    className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
                                    aria-expanded={isOpen}
                                >
                                    <span className="text-sm font-medium text-white">{item.q}</span>
                                    <ChevronDown className={`h-4 w-4 text-white/65 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                                </button>
                                <AnimatePresence initial={false}>
                                    {isOpen ? (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-4 pb-4 text-sm leading-7 text-white/65">{item.a}</p>
                                        </motion.div>
                                    ) : null}
                                </AnimatePresence>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
