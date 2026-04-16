"use client";

import { Check } from "lucide-react";
import { useState } from "react";

import { Reveal } from "@/app/components/site/Reveal";
import { pricingPlans } from "@/app/components/site/site-data";

type BillingMode = "referencia" | "proyecto";

export function PricingSection() {
    const [mode, setMode] = useState<BillingMode>("referencia");

    return (
        <section className="atlas-section" id="precios">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">Precios claros para cada etapa</h2>
                    <div className="mt-5 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1">
                        <button
                            type="button"
                            onClick={() => setMode("referencia")}
                            className={`rounded-full px-4 py-2 text-sm ${mode === "referencia" ? "bg-[#6C63FF] text-white" : "text-white/68"
                                }`}
                            aria-label="Ver precio de referencia"
                        >
                            Referencia
                        </button>
                        <button
                            type="button"
                            onClick={() => setMode("proyecto")}
                            className={`rounded-full px-4 py-2 text-sm ${mode === "proyecto" ? "bg-[#6C63FF] text-white" : "text-white/68"
                                }`}
                            aria-label="Ver precio por proyecto"
                        >
                            Proyecto
                        </button>
                    </div>
                </Reveal>

                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                    {pricingPlans.map((plan, index) => (
                        <Reveal key={plan.name} delay={index * 0.07}>
                            <article
                                className={`glass-card rounded-3xl border p-6 ${plan.highlighted ? "border-[#6C63FF]/60 shadow-[0_25px_80px_-45px_rgba(108,99,255,0.95)]" : ""
                                    }`}
                            >
                                {plan.badge ? (
                                    <span className="rounded-full border border-[#6C63FF]/35 bg-[#6C63FF]/10 px-3 py-1 text-xs uppercase tracking-[0.16em] text-white/90">
                                        {plan.badge}
                                    </span>
                                ) : null}

                                <h3 className="atlas-heading mt-3 text-2xl font-semibold">{plan.name}</h3>
                                <p className="mt-2 text-white/68">{plan.description}</p>
                                <p className="atlas-heading mt-6 text-3xl font-semibold">
                                    {mode === "referencia" ? plan.monthly : plan.oneTime}
                                </p>

                                <ul className="mt-6 space-y-2.5 text-sm text-white/75">
                                    {plan.features.map((feature) => (
                                        <li key={feature} className="flex items-start gap-2.5">
                                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#6C63FF]" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <a href="#contacto" className="button-primary mt-7 w-full px-5 py-3 text-sm" aria-label={`Elegir plan ${plan.name}`}>
                                    Elegir plan
                                </a>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
