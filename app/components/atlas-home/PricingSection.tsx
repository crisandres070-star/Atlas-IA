"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import { SectionTitle } from "./atoms";

type PricingPlan = {
    name: string;
    monthly: string;
    once: string;
    description: string;
    features: string[];
    featured?: boolean;
};

const plans: PricingPlan[] = [
    {
        name: "Starter",
        monthly: "desde $299 USD",
        once: "$299 USD unico",
        description: "Landing page premium",
        features: ["Diseño premium", "Responsive completo", "SEO base", "1 iteracion visual"],
    },
    {
        name: "Growth",
        monthly: "desde $799 USD",
        once: "$799 USD unico",
        description: "Web completa + automatizacion",
        features: ["Web multi-seccion", "Automatizaciones IA", "Integraciones", "Soporte inicial"],
        featured: true,
    },
    {
        name: "Enterprise",
        monthly: "Cotizacion",
        once: "Cotizacion",
        description: "Software/SaaS personalizado",
        features: ["Arquitectura dedicada", "Seguridad avanzada", "DevOps", "Roadmap evolutivo"],
    },
] as const;

export function PricingSection() {
    const [mode, setMode] = useState<"monthly" | "once">("monthly");

    return (
        <section className="atlas-section">
            <div className="atlas-container">
                <SectionTitle
                    label="Precios"
                    title="Planes claros para cada etapa"
                    subtitle="Elige un punto de partida y escala según tu crecimiento."
                />

                <div className="mx-auto mt-8 inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
                    <button
                        onClick={() => setMode("monthly")}
                        className={`rounded-lg px-4 py-2 text-sm ${mode === "monthly" ? "bg-[#6C63FF] text-white" : "text-white/65"}`}
                    >
                        Mensual
                    </button>
                    <button
                        onClick={() => setMode("once")}
                        className={`rounded-lg px-4 py-2 text-sm ${mode === "once" ? "bg-[#6C63FF] text-white" : "text-white/65"}`}
                    >
                        Unico
                    </button>
                </div>

                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {plans.map((plan) => (
                        <article
                            key={plan.name}
                            className={`relative rounded-2xl border p-6 ${plan.featured
                                ? "pricing-shimmer"
                                : ""
                                } ${plan.featured
                                    ? "border-[#6C63FF]/70 bg-[#6C63FF]/10"
                                    : "border-white/10 bg-white/[0.03]"
                                }`}
                        >
                            {plan.featured ? (
                                <span className="absolute -top-3 left-6 rounded-full bg-[#6C63FF] px-3 py-1 text-xs font-medium text-white">
                                    Mas popular
                                </span>
                            ) : null}
                            <h3 className="atlas-heading text-2xl text-white">{plan.name}</h3>
                            <p className="mt-1 text-sm text-white/65">{plan.description}</p>
                            <p className="mt-5 text-2xl font-semibold text-white">
                                {mode === "monthly" ? plan.monthly : plan.once}
                            </p>

                            <ul className="mt-5 space-y-2">
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex items-center gap-2 text-sm text-white/75">
                                        <Check className="h-4 w-4 text-[#6C63FF]" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contacto"
                                className={`${plan.featured
                                    ? "button-primary"
                                    : "button-ghost border-white/20 bg-transparent hover:border-[#6C63FF]/55 hover:bg-[#6C63FF]/10"
                                    } mt-6 inline-flex rounded-xl px-4 py-2.5 text-sm`}
                            >
                                Elegir plan
                            </a>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
