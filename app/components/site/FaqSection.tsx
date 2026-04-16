"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/app/components/site/Reveal";
import { faqs } from "@/app/components/site/site-data";

export function FaqSection() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section className="atlas-section" id="faq">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">Preguntas frecuentes</h2>
                </Reveal>

                <div className="mt-8 space-y-3">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;

                        return (
                            <Reveal key={faq.question} delay={index * 0.03}>
                                <article className="glass-card rounded-2xl border px-5 py-4">
                                    <button
                                        type="button"
                                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                        className="flex w-full items-center justify-between gap-4 text-left"
                                        aria-expanded={isOpen}
                                        aria-label={`Ver respuesta de: ${faq.question}`}
                                    >
                                        <span className="atlas-heading text-lg font-semibold">{faq.question}</span>
                                        <ChevronDown className={`h-4 w-4 shrink-0 text-white/70 transition ${isOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    <AnimatePresence initial={false}>
                                        {isOpen ? (
                                            <motion.p
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.2 }}
                                                className="overflow-hidden pr-6 pt-3 text-sm leading-7 text-white/72"
                                            >
                                                {faq.answer}
                                            </motion.p>
                                        ) : null}
                                    </AnimatePresence>
                                </article>
                            </Reveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
