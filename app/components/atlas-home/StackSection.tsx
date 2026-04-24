"use client";

import { SectionTitle } from "./atoms";
import { stackLogos } from "./content";

export function StackSection() {
    const repeated = [...stackLogos, ...stackLogos];

    return (
        <section className="atlas-section overflow-hidden">
            <div className="atlas-container">
                <SectionTitle
                    label="Stack"
                    title="Tecnologia que domina el mercado"
                    subtitle="Trabajamos con herramientas modernas para construir productos veloces, robustos y listos para escalar."
                />
            </div>

            <div
                className="mt-12 border-y border-white/10 bg-transparent py-4"
                style={{
                    WebkitMaskImage:
                        "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                    maskImage:
                        "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                }}
            >
                <div className="marquee-track gap-3">
                    {repeated.map((logo, i) => (
                        <span
                            key={`${logo}-${i}`}
                            className="inline-flex min-w-[140px] items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/70"
                        >
                            {logo}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
