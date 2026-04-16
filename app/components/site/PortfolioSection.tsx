import Image from "next/image";

import { Reveal } from "@/app/components/site/Reveal";
import { portfolio } from "@/app/components/site/site-data";

export function PortfolioSection() {
    return (
        <section id="portafolio" className="atlas-section scroll-mt-28">
            <div className="atlas-container">
                <Reveal>
                    <span className="atlas-label">Casos aplicados</span>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">
                        Soluciones construidas para objetivos de negocio concretos
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
                        No mostramos solo pantallas: cada proyecto responde a un contexto real y una necesidad operativa.
                    </p>
                </Reveal>

                <div className="mt-10 space-y-4">
                    {portfolio.map((project, index) => (
                        <Reveal key={project.title} delay={index * 0.07}>
                            <article className="glass-card glass-card-hover group overflow-hidden rounded-3xl border">
                                <div className="grid gap-0 lg:grid-cols-[0.52fr_0.48fr]">
                                    <div className="relative min-h-64 overflow-hidden">
                                        <Image
                                            src={project.image}
                                            alt={`Mockup del proyecto ${project.title}`}
                                            fill
                                            className="object-cover transition duration-300 group-hover:scale-[1.03]"
                                            sizes="(max-width: 1024px) 100vw, 52vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
                                        <span className="absolute left-4 top-4 inline-flex rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/85">
                                            Visual referencial
                                        </span>
                                        <div className="absolute inset-x-4 bottom-4 opacity-0 transition group-hover:opacity-100">
                                            <a
                                                href="#contacto"
                                                className="inline-flex rounded-full border border-white/20 bg-black/45 px-4 py-2 text-sm text-white"
                                            >
                                                Solicitar una solucion similar
                                            </a>
                                        </div>
                                    </div>

                                    <div className="p-6 sm:p-8">
                                        <p className="inline-flex rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-white/70">
                                            {project.category}
                                        </p>
                                        <h3 className="atlas-heading text-2xl font-semibold">{project.title}</h3>
                                        <p className="mt-3 text-sm leading-6 text-white/72">{project.description}</p>

                                        <div className="mt-5 flex flex-wrap gap-2">
                                            {project.tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 text-xs text-white/70"
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>

                                        <div className="mt-6 grid gap-2 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-white/78">
                                            <p>
                                                <span className="text-white/55">Objetivo:</span> {project.objective}
                                            </p>
                                            <p>
                                                <span className="text-white/55">Solucion:</span> {project.solution}
                                            </p>
                                            <p>
                                                <span className="text-white/55">Enfoque:</span> {project.approach}
                                            </p>
                                        </div>

                                        <p className="mt-4 inline-flex rounded-full border border-[#6C63FF]/35 bg-[#6C63FF]/10 px-3 py-1.5 text-sm text-white/90">
                                            Enfoque final: {project.result}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>

                <Reveal className="mt-8 text-sm text-white/65">
                    ¿Quieres evaluar un caso para tu empresa? Conversemos tu contexto y alcance.
                </Reveal>
            </div>
        </section>
    );
}
