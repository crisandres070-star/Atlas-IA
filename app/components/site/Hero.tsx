import Image from "next/image";
import {
    ArrowRight,
    BadgeCheck,
    ChartNoAxesCombined,
    Cpu,
    Layers3,
    ShieldCheck,
    Sparkles,
    Workflow,
} from "lucide-react";

import {
    brand,
    heroVisual,
    heroMetrics,
    heroPillars,
    heroTags,
} from "@/app/components/site/site-data";

const heroMetricIcons = [Sparkles, ShieldCheck, Workflow] as const;

export function Hero() {
    return (
        <section id="inicio" className="scroll-mt-28 px-6 pb-28 pt-32 sm:pb-32 sm:pt-40 lg:pb-40 lg:pt-44">
            <div className="mx-auto grid max-w-7xl gap-16 md:gap-20 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1fr)] lg:items-center lg:gap-24 xl:gap-28">
                <div className="relative max-w-[35rem] xl:max-w-[36.5rem]">
                    <div
                        className="absolute -left-8 top-20 hidden h-40 w-px lg:block"
                        style={{ background: "linear-gradient(180deg, transparent, rgb(var(--atlas-brand-cyan-rgb) / 0.66), transparent)" }}
                    />

                    <span className="atlas-brand-badge inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.24em] sm:px-4 sm:py-1.5 sm:text-[0.68rem] sm:tracking-[0.34em]">
                        <span className="atlas-brand-dot h-[0.3rem] w-[0.3rem] rounded-full sm:h-2 sm:w-2" />
                        <span className="sm:hidden">Atlas IA</span>
                        <span className="hidden sm:inline">Atlas IA · Agencia digital premium</span>
                    </span>

                    <h1 className="mt-8 max-w-[12.6ch] text-balance font-display text-[2.45rem] font-medium leading-[1.04] tracking-[-0.04em] text-white sm:text-[3.85rem] md:text-[4.18rem] lg:text-[4.45rem] xl:text-[4.75rem]">
                        Soluciones de
                        <span className="atlas-gradient-text block py-1">
                            Inteligencia Artificial
                        </span>
                        y desarrollo web para empresas
                    </h1>

                    <p className="mt-7 max-w-[31.5rem] text-pretty text-[0.96rem] leading-[1.78rem] text-slate-300 sm:text-[1.06rem] sm:leading-8 lg:max-w-[30rem] lg:text-[1.1rem] lg:leading-[2.02rem]">
                        En Atlas IA creamos páginas web profesionales, automatizaciones con
                        IA y software personalizado para empresas y emprendedores que
                        quieren crecer con tecnología.
                    </p>

                    <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                        <a
                            href="#servicios"
                            className="atlas-button-primary inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.92rem] font-semibold transition hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
                        >
                            Ver servicios
                            <ArrowRight className="h-4 w-4" />
                        </a>
                        <a
                            href="#contacto"
                            className="atlas-button-secondary inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-[0.92rem] font-semibold transition hover:-translate-y-0.5 sm:px-8 sm:py-4 sm:text-sm"
                        >
                            Solicitar proyecto
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </div>

                    <div className="mt-7 flex max-w-[30rem] flex-wrap gap-2.5">
                        {heroTags.map((tag) => (
                            <span
                                key={tag}
                                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[0.74rem] leading-5 text-slate-300 sm:px-3.5 sm:py-2 sm:text-[0.82rem]"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="mt-12 grid gap-4 sm:grid-cols-3 lg:gap-3.5">
                        {heroMetrics.map((metric, index) => (
                            <div key={metric.label} className="atlas-card rounded-[28px] px-4 py-5 xl:px-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100">
                                        {(() => {
                                            const Icon = heroMetricIcons[index];
                                            return <Icon className="h-[1.125rem] w-[1.125rem]" />;
                                        })()}
                                    </span>
                                    <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                        0{index + 1}
                                    </p>
                                </div>
                                <p className="mt-5 font-display text-[1.45rem] font-medium text-white sm:text-[1.65rem] xl:text-[1.72rem]">
                                    {metric.value}
                                </p>
                                <p className="mt-2 text-[0.85rem] leading-5 text-slate-400 sm:text-sm sm:leading-6">
                                    {metric.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative mx-auto w-full max-w-[620px] lg:justify-self-end lg:max-w-[580px] lg:pt-4 xl:max-w-[630px] 2xl:max-w-[660px]">
                    <div className="absolute -inset-5 hidden rounded-[44px] border border-white/6 lg:block" />
                    <div className="absolute left-1/2 top-4 h-[17rem] w-[17rem] -translate-x-1/2 rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-cyan-rgb) / 0.12)" }} />
                    <div className="absolute bottom-[4.5rem] right-8 h-[13rem] w-[13rem] rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-violet-rgb) / 0.1)" }} />

                    <div className="atlas-panel relative overflow-hidden rounded-[40px] p-4 sm:p-5 xl:p-6">
                        <div
                            className="absolute inset-0 opacity-90"
                            style={{
                                background:
                                    "radial-gradient(circle at top right, rgba(56, 189, 248, 0.2), transparent 34%), radial-gradient(circle at bottom left, rgba(139, 92, 246, 0.18), transparent 38%)",
                            }}
                        />
                        <div className="atlas-grid opacity-60" />

                        <div className="relative">
                            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                                <div className="max-w-[24rem]">
                                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                                        Atlas Command
                                    </p>
                                    <h2 className="mt-2 font-display text-[1.52rem] font-medium tracking-[-0.03em] text-white sm:text-[1.95rem] xl:text-[2.05rem]">
                                        Arquitectura comercial y tecnológica
                                    </h2>
                                </div>
                                <span className="atlas-brand-badge inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-slate-100 sm:px-3 sm:text-[0.7rem] sm:tracking-[0.22em]">
                                    <span className="atlas-brand-dot animate-pulse-soft h-2 w-2 rounded-full" />
                                    Deploy ready
                                </span>
                            </div>

                            <div className="mt-5 atlas-screen-shell">
                                <div className="atlas-screen-chrome">
                                    <div className="flex min-w-0 items-center gap-4">
                                        <div className="atlas-screen-dots">
                                            <span />
                                            <span />
                                            <span />
                                        </div>
                                        <p className="atlas-screen-title truncate">Atlas command interface</p>
                                    </div>
                                    <div className="relative h-5 w-[4.8rem] sm:hidden">
                                        <Image
                                            src={brand.horizontalLogoSrc}
                                            alt={brand.horizontalLogoAlt}
                                            fill
                                            sizes="77px"
                                            className="object-contain object-right opacity-90"
                                        />
                                    </div>
                                    <span className="atlas-screen-badge">
                                        <span className="h-2 w-2 rounded-full bg-cyan-300" />
                                        Live system
                                    </span>
                                </div>

                                <div className="relative p-2.5 sm:p-3">
                                    <div className="atlas-visual-frame rounded-[30px] border border-white/10 bg-slate-950/70">
                                        <Image
                                            src={heroVisual.src}
                                            alt={heroVisual.alt}
                                            width={1600}
                                            height={1100}
                                            priority
                                            sizes="(max-width: 1024px) 100vw, 680px"
                                            className="h-auto w-full rounded-[30px]"
                                        />
                                    </div>

                                    <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 grid gap-3 sm:inset-x-5 sm:bottom-5 lg:grid-cols-[1fr_auto]">
                                        <div className="rounded-[22px] border border-white/10 bg-slate-950/76 px-4 py-3.5 backdrop-blur-xl">
                                            <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                                Product layer
                                            </p>
                                            <p className="mt-2 max-w-[18rem] text-sm leading-6 text-white">
                                                Interfaz de software limpia, orientada a credibilidad, control visual y lectura ejecutiva.
                                            </p>
                                        </div>
                                        <div className="hidden rounded-[22px] border border-white/10 bg-slate-950/76 px-4 py-3.5 backdrop-blur-xl lg:block lg:min-w-[15rem]">
                                            <div className="relative h-9 w-[10.5rem]">
                                                <Image
                                                    src={brand.fullLogoSrc}
                                                    alt={brand.fullLogoAlt}
                                                    fill
                                                    sizes="168px"
                                                    className="object-contain object-left"
                                                />
                                            </div>
                                            <div className="mt-2.5">
                                                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                                    Atlas IA
                                                </p>
                                                <p className="mt-1 text-sm font-medium text-white">
                                                    Presencia de marca integrada sin competir con el mensaje principal.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-6 grid gap-4 sm:grid-cols-[1.04fr_0.96fr]">
                                <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-4">
                                        <div>
                                            <p className="text-sm font-medium text-slate-200">Atlas Stack</p>
                                            <p className="mt-1 text-sm leading-6 text-slate-400">
                                                Diseño, software, automatización y una base lista para
                                                escalar por etapas.
                                            </p>
                                        </div>
                                        <Cpu className="h-5 w-5 text-cyan-200" />
                                    </div>

                                    <div className="mt-6 space-y-5">
                                        {heroPillars.map((pillar) => (
                                            <div key={pillar.label} className="space-y-2">
                                                <div className="flex items-center justify-between gap-4 text-sm text-slate-300">
                                                    <span>{pillar.label}</span>
                                                    <span className="text-slate-500">{pillar.progress}%</span>
                                                </div>
                                                <div className="h-2 rounded-full bg-white/8">
                                                    <div
                                                        className="atlas-progress-fill h-2 rounded-full"
                                                        style={{ width: `${pillar.progress}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <div className="rounded-[32px] border border-white/10 bg-slate-950/70 p-5 sm:p-6">
                                        <div className="flex items-center justify-between gap-4">
                                            <p className="text-sm font-medium text-slate-200">Flujo Atlas</p>
                                            <Workflow className="h-5 w-5 text-violet-200" />
                                        </div>

                                        <div className="mt-5 space-y-3">
                                            <div className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-white/5 p-3.5">
                                                <ChartNoAxesCombined className="mt-0.5 h-4 w-4 text-cyan-200" />
                                                <div>
                                                    <p className="text-sm font-medium text-white">Discovery + estrategia</p>
                                                    <p className="mt-1 text-xs leading-6 text-slate-400">
                                                        Oferta, jerarquía y estructura comercial.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-white/5 p-3.5">
                                                <Layers3 className="mt-0.5 h-4 w-4 text-sky-200" />
                                                <div>
                                                    <p className="text-sm font-medium text-white">UI system premium</p>
                                                    <p className="mt-1 text-xs leading-6 text-slate-400">
                                                        Tipografía, espaciado y detalles de alto nivel.
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="flex items-start gap-3 rounded-[22px] border border-white/8 bg-white/5 p-3.5">
                                                <ShieldCheck className="mt-0.5 h-4 w-4 text-violet-200" />
                                                <div>
                                                    <p className="text-sm font-medium text-white">Lanzamiento sólido</p>
                                                    <p className="mt-1 text-xs leading-6 text-slate-400">
                                                        Rendimiento, confianza visual y base escalable.
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="mt-5 border-t border-white/8 pt-4">
                                            <div className="flex items-center justify-between gap-4">
                                                <p className="text-sm font-medium text-slate-200">Criterios de ejecución</p>
                                                <BadgeCheck className="h-5 w-5 text-emerald-200" />
                                            </div>
                                            <div className="mt-4 flex flex-wrap gap-2">
                                                {heroTags.map((tag) => (
                                                    <span
                                                        key={tag}
                                                        className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
                                                    >
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}