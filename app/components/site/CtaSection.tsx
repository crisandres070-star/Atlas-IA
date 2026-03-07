import Image from "next/image";
import { ArrowRight, MessageCircle } from "lucide-react";

import { ctaVisual, whatsappUrl } from "@/app/components/site/site-data";

export function CtaSection() {
    return (
        <section className="px-6 py-12 sm:py-16">
            <div className="mx-auto max-w-7xl">
                <div className="atlas-panel relative overflow-hidden rounded-[38px] px-8 py-10 sm:px-10 sm:py-12">
                    <div
                        className="absolute inset-0"
                        style={{
                            background:
                                "radial-gradient(circle at left center, rgb(var(--atlas-brand-cyan-rgb) / 0.14), transparent 28%), radial-gradient(circle at center right, rgb(var(--atlas-brand-blue-rgb) / 0.12), transparent 28%), radial-gradient(circle at right center, rgb(var(--atlas-brand-violet-rgb) / 0.18), transparent 30%)",
                        }}
                    />

                    <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
                        <div className="max-w-3xl">
                            <span className="atlas-brand-badge inline-flex rounded-full px-3.5 py-1.5 text-[0.8rem] text-slate-100 sm:px-4 sm:py-2 sm:text-sm">
                                Impulso comercial y tecnológico
                            </span>
                            <h2 className="mt-6 text-balance font-display text-[2.15rem] font-medium leading-[1.05] tracking-[-0.035em] text-white sm:text-4xl lg:text-[3.4rem]">
                                ¿Tienes un proyecto en mente?
                            </h2>
                            <p className="mt-4 max-w-2xl text-[1rem] leading-7 text-slate-300 sm:text-lg sm:leading-8">
                                Conversemos y llevemos tu idea al siguiente nivel con tecnología.
                            </p>
                        </div>

                        <div className="flex flex-col gap-4">
                            <div className="atlas-visual-frame rounded-[30px] border border-white/10 bg-slate-950/64 p-2.5">
                                <Image
                                    src={ctaVisual.src}
                                    alt={ctaVisual.alt}
                                    width={1080}
                                    height={820}
                                    sizes="(max-width: 1024px) 100vw, 40vw"
                                    className="h-auto w-full rounded-[24px]"
                                />

                                <div className="pointer-events-none absolute inset-x-5 bottom-5 rounded-[22px] border border-white/10 bg-slate-950/74 px-4 py-3 backdrop-blur-xl">
                                    <p className="text-[0.68rem] uppercase tracking-[0.3em] text-slate-500">
                                        Visual closing
                                    </p>
                                    <p className="mt-2 text-sm leading-6 text-white">
                                        Una composición lista para comunicar software, conexiones, crecimiento y nivel técnico.
                                    </p>
                                </div>
                            </div>

                            <div className="rounded-[28px] border border-white/10 bg-slate-950/55 p-5 backdrop-blur-xl">
                                <p className="text-[0.68rem] uppercase tracking-[0.3em] text-slate-500">
                                    Atlas IA
                                </p>
                                <p className="mt-3 text-[0.92rem] leading-6 text-slate-300 sm:text-sm sm:leading-7">
                                    Web premium, automatización con IA y base técnica lista para escalar.
                                </p>
                                <div className="mt-5 flex flex-col items-start gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-start">
                                    <a
                                        href="#contacto"
                                        className="atlas-button-primary inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.92rem] font-semibold transition hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-sm"
                                    >
                                        Solicitar proyecto
                                        <ArrowRight className="h-4 w-4" />
                                    </a>
                                    <a
                                        href={whatsappUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="atlas-button-secondary inline-flex w-fit max-w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.92rem] font-semibold transition hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-sm"
                                    >
                                        Hablar por WhatsApp
                                        <MessageCircle className="h-4 w-4" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}