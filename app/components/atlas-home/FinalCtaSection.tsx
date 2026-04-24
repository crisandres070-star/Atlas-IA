import { ArrowRight } from "lucide-react";
import { CtaParticles } from "./CtaParticles";

export function FinalCtaSection() {
    return (
        <section className="atlas-section">
            <div className="atlas-container">
                <div className="relative overflow-hidden rounded-3xl border border-[#6C63FF]/35 bg-gradient-to-br from-[#6C63FF]/20 via-[#6C63FF]/10 to-transparent p-8 sm:p-12">
                    <CtaParticles />
                    <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-[#6C63FF]/25 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 right-0 h-64 w-64 rounded-full bg-[#6C63FF]/15 blur-3xl" />
                    <div className="relative max-w-3xl">
                        <h2 className="atlas-heading text-4xl font-semibold leading-tight text-white sm:text-5xl">
                            Listo para llevar tu empresa al siguiente nivel?
                        </h2>
                        <p className="mt-4 text-base leading-7 text-white/70">
                            Cuéntanos tu objetivo y te proponemos una ruta técnica con impacto real en negocio.
                        </p>
                        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                            <a href="#contacto" className="button-primary rounded-xl px-6 py-3 text-sm">
                                Solicitar proyecto <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="https://wa.me/56955307960"
                                target="_blank"
                                rel="noreferrer"
                                className="button-ghost rounded-xl px-6 py-3 text-sm"
                            >
                                WhatsApp directo
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
