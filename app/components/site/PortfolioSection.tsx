import Image from "next/image";
import { ArrowUpRight, LayoutTemplate, Sparkles } from "lucide-react";

import { SectionHeading } from "@/app/components/site/SectionHeading";
import { portfolioItems } from "@/app/components/site/site-data";

const accentStyles = {
    cyan: {
        frame: "border-[rgba(196,241,247,0.22)]",
        badge: "border-[rgba(196,241,247,0.22)] bg-[linear-gradient(135deg,rgba(196,241,247,0.12),rgba(59,89,187,0.08))] text-[#ECFDFF]",
        glow: "linear-gradient(135deg, rgba(196, 241, 247, 0.24), rgba(59, 89, 187, 0.08))",
    },
    blue: {
        frame: "border-[rgba(59,89,187,0.26)]",
        badge: "border-[rgba(59,89,187,0.26)] bg-[linear-gradient(135deg,rgba(59,89,187,0.18),rgba(33,54,120,0.1))] text-[#DFE7FF]",
        glow: "linear-gradient(135deg, rgba(59, 89, 187, 0.22), rgba(25, 40, 92, 0.08))",
    },
    violet: {
        frame: "border-[rgba(153,62,250,0.24)]",
        badge: "border-[rgba(153,62,250,0.24)] bg-[linear-gradient(135deg,rgba(153,62,250,0.16),rgba(104,55,148,0.1))] text-[#F5EFFF]",
        glow: "linear-gradient(135deg, rgba(153, 62, 250, 0.22), rgba(82, 36, 138, 0.08))",
    },
} as const;

export function PortfolioSection() {
    return (
        <section id="portafolio" className="scroll-mt-28 px-6 py-32 sm:py-36 lg:py-40">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Portafolio"
                    title="Maquetas pensadas para mostrar nivel, criterio y capacidad de ejecución"
                    description="Estas piezas demo funcionan como base comercial para presentar propuestas visuales sólidas a futuros clientes y demostrar el estándar de Atlas IA."
                    align="center"
                />

                <div className="grid gap-8 lg:grid-cols-3">
                    {portfolioItems.map((item, index) => {
                        const accent = accentStyles[item.accent];

                        return (
                            <article
                                key={item.title}
                                className="atlas-card group flex h-full flex-col rounded-[38px] p-8 transition duration-500 hover:-translate-y-2 hover:border-white/18"
                            >
                                <div className={`atlas-screen-shell ${accent.frame}`}>
                                    <div className="atlas-screen-chrome">
                                        <div className="flex min-w-0 items-center gap-4">
                                            <div className="atlas-screen-dots">
                                                <span />
                                                <span />
                                                <span />
                                            </div>
                                            <p className="atlas-screen-title truncate">Desktop preview</p>
                                        </div>
                                        <span
                                            className={`hidden rounded-full border px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.18em] sm:inline-flex ${accent.badge}`}
                                        >
                                            Case study
                                        </span>
                                    </div>

                                    <div className="p-3">
                                        <div className="atlas-visual-frame relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/70">
                                            <Image
                                                src={item.imageSrc}
                                                alt={item.imageAlt}
                                                width={1080}
                                                height={820}
                                                sizes="(max-width: 1024px) 100vw, 33vw"
                                                className="h-auto w-full rounded-[28px] transition duration-500 group-hover:scale-[1.02]"
                                            />
                                        </div>

                                        <div className="mt-4 flex items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-slate-950/68 p-4">
                                            <div>
                                                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-slate-500">
                                                    {item.category}
                                                </p>
                                                <h3 className="mt-3 max-w-[15rem] text-balance font-display text-[1.05rem] font-medium leading-[1.12] text-white sm:text-[1.2rem]">
                                                    {item.previewTitle}
                                                </h3>
                                            </div>
                                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white">
                                                <LayoutTemplate className="h-5 w-5" />
                                            </div>
                                        </div>

                                        <div aria-hidden className="atlas-device-stand" />
                                    </div>
                                </div>

                                <div className="flex flex-1 flex-col px-1 pb-1 pt-8">
                                    <div className="flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                                0{index + 1}
                                            </span>
                                            <span
                                                className={`inline-flex w-fit rounded-full border px-2.5 py-1 text-[0.68rem] font-medium sm:px-3 sm:text-xs ${accent.badge}`}
                                            >
                                                {item.category}
                                            </span>
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-[0.62rem] uppercase tracking-[0.22em] text-slate-500 sm:text-[0.68rem] sm:tracking-[0.28em]">
                                            <Sparkles className="h-3.5 w-3.5" />
                                            Proyecto demo
                                        </span>
                                    </div>
                                    <h3 className="mt-6 text-balance font-display text-[1.7rem] font-medium leading-[1.05] tracking-[-0.035em] text-white sm:text-[2.05rem]">
                                        {item.title}
                                    </h3>
                                    <p className="mt-4 text-[0.96rem] leading-6 text-slate-300 sm:text-base sm:leading-7">
                                        {item.description}
                                    </p>

                                    <div className="mt-7 flex flex-wrap gap-2">
                                        {item.previewTags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1.5 text-[0.68rem] font-medium text-slate-300 sm:px-3 sm:py-2 sm:text-xs"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="mt-6 grid grid-cols-3 gap-3">
                                        {item.metrics.map((metric) => (
                                            <div
                                                key={metric}
                                                className="rounded-[22px] border border-white/10 bg-white/5 p-3.5"
                                            >
                                                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                                    Focus
                                                </p>
                                                <p className="mt-2 text-sm font-medium text-white">
                                                    {metric}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <a
                                        href="#contacto"
                                        className="mt-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(255,255,255,0.04))] px-4 py-2.5 text-[0.92rem] font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/18 hover:bg-white/10 sm:py-3 sm:text-sm"
                                    >
                                        Ver demo
                                        <ArrowUpRight className="h-4 w-4" />
                                    </a>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}