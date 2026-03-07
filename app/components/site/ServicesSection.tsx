import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";

import { SectionHeading } from "@/app/components/site/SectionHeading";
import { services } from "@/app/components/site/site-data";

const accentStyles = {
    cyan: {
        badge: "border-[rgba(196,241,247,0.22)] bg-[linear-gradient(135deg,rgba(196,241,247,0.12),rgba(59,89,187,0.08))] text-[#ECFDFF]",
        icon: "border-[rgba(196,241,247,0.22)] bg-[linear-gradient(135deg,rgba(196,241,247,0.12),rgba(59,89,187,0.08))] text-[#ECFDFF]",
        glow: "rgba(196, 241, 247, 0.16)",
    },
    blue: {
        badge: "border-[rgba(59,89,187,0.26)] bg-[linear-gradient(135deg,rgba(59,89,187,0.18),rgba(33,54,120,0.1))] text-[#DFE7FF]",
        icon: "border-[rgba(59,89,187,0.26)] bg-[linear-gradient(135deg,rgba(59,89,187,0.18),rgba(33,54,120,0.1))] text-[#DFE7FF]",
        glow: "rgba(59, 89, 187, 0.18)",
    },
    violet: {
        badge: "border-[rgba(153,62,250,0.24)] bg-[linear-gradient(135deg,rgba(153,62,250,0.16),rgba(104,55,148,0.1))] text-[#F5EFFF]",
        icon: "border-[rgba(153,62,250,0.24)] bg-[linear-gradient(135deg,rgba(153,62,250,0.16),rgba(104,55,148,0.1))] text-[#F5EFFF]",
        glow: "rgba(153, 62, 250, 0.16)",
    },
} as const;

export function ServicesSection() {
    return (
        <section id="servicios" className="scroll-mt-28 px-6 py-32 sm:py-36 lg:py-40">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Servicios"
                    title="Soluciones digitales pensadas para vender, optimizar y escalar"
                    description="Desarrollamos experiencias web y productos tecnológicos con una ejecución visual cuidada, estructura profesional y foco comercial real."
                    align="center"
                />

                <div className="grid gap-8 lg:grid-cols-2 2xl:grid-cols-4">
                    {services.map((service, index) => {
                        const Icon = service.icon;
                        const accent = accentStyles[service.accent];

                        return (
                            <article
                                key={service.title}
                                className="atlas-card group relative flex h-full flex-col overflow-hidden rounded-[36px] p-8 sm:p-9 transition duration-500 hover:-translate-y-2 hover:border-white/18"
                            >
                                <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-50" />
                                <div
                                    className="absolute inset-x-6 top-0 h-24 rounded-full blur-3xl transition duration-500 group-hover:opacity-100"
                                    style={{ backgroundColor: accent.glow }}
                                />

                                <div className="relative flex flex-1 flex-col">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="space-y-3">
                                            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                                0{index + 1}
                                            </p>
                                            <span
                                                className={`mt-3 inline-flex rounded-full border px-2.5 py-1 text-[0.68rem] font-medium sm:px-3 sm:text-xs ${accent.badge}`}
                                            >
                                                {service.tag}
                                            </span>
                                        </div>

                                        <div
                                            className={`flex h-14 w-14 items-center justify-center rounded-[20px] border ${accent.icon} shadow-[0_20px_44px_-28px_rgba(2,6,23,0.9)]`}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </div>
                                    </div>

                                    <h3 className="mt-8 text-balance font-display text-[1.55rem] font-medium leading-[1.06] tracking-[-0.03em] text-white sm:text-[2rem]">
                                        {service.title}
                                    </h3>

                                    <div className="mt-8 atlas-screen-shell">
                                        <div className="atlas-screen-chrome">
                                            <div className="flex min-w-0 items-center gap-4">
                                                <div className="atlas-screen-dots">
                                                    <span />
                                                    <span />
                                                    <span />
                                                </div>
                                                <p className="atlas-screen-title truncate">Service preview</p>
                                            </div>
                                            <span className={`hidden rounded-full border px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] sm:inline-flex ${accent.badge}`}>
                                                Atlas UI
                                            </span>
                                        </div>

                                        <div className="p-2.5">
                                            <div className="atlas-visual-frame rounded-[26px] border border-white/10 bg-slate-950/72">
                                                <Image
                                                    src={service.imageSrc}
                                                    alt={service.imageAlt}
                                                    width={720}
                                                    height={520}
                                                    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 24vw"
                                                    className="h-auto w-full rounded-[26px] transition duration-500 group-hover:scale-[1.02]"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <p className="mt-6 text-[0.96rem] leading-6 text-slate-300 sm:text-base sm:leading-7">
                                        {service.description}
                                    </p>

                                    <div className="mt-7 space-y-3.5">
                                        {service.points.map((point) => (
                                            <div key={point} className="flex items-start gap-3 rounded-[20px] border border-white/8 bg-white/5 px-4 py-3.5">
                                                <span className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border ${accent.icon}`}>
                                                    <Check className="h-3 w-3" />
                                                </span>
                                                <p className="text-[0.88rem] leading-5 text-slate-300 sm:text-sm sm:leading-6">{point}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="mt-auto border-t border-white/10 pt-6">
                                        <div className="flex flex-col gap-4">
                                            <p className="max-w-[15rem] text-[0.88rem] leading-[1.45rem] text-slate-400 sm:text-sm sm:leading-6">
                                                {service.note}
                                            </p>
                                            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-2 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-slate-200 transition group-hover:border-white/18 group-hover:text-white sm:px-4 sm:py-2.5 sm:text-xs sm:tracking-[0.24em]">
                                                Explorar
                                                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5" />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}