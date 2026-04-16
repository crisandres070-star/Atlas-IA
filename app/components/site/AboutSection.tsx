import Image from "next/image";

import { Reveal } from "@/app/components/site/Reveal";
import { values } from "@/app/components/site/site-data";

export function AboutSection() {
    return (
        <section id="nosotros" className="atlas-section scroll-mt-28">
            <div className="atlas-container">
                <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                    <Reveal>
                        <div className="glass-card overflow-hidden rounded-3xl border">
                            <div className="relative h-[420px] w-full">
                                <Image
                                    src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80"
                                    alt="Equipo de Atlas IA trabajando en estrategia y producto"
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                />
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.08}>
                        <span className="atlas-label">Que nos diferencia</span>
                        <h2 className="atlas-heading mt-4 text-3xl font-semibold sm:text-4xl">
                            Mas que diseno: construimos herramientas digitales utiles para tu operacion
                        </h2>
                        <p className="mt-5 text-sm leading-7 text-white/72 sm:text-base">
                            Atlas IA nace en Chile para cerrar la brecha entre la idea comercial y la implementacion
                            tecnica. Combinamos desarrollo web, software y automatizacion para que tu empresa tenga
                            presencia profesional y, al mismo tiempo, procesos mas eficientes.
                        </p>

                        <div className="mt-8 grid gap-3 sm:grid-cols-3">
                            {values.map((value) => {
                                const Icon = value.icon;

                                return (
                                    <article key={value.title} className="glass-card rounded-2xl border p-4">
                                        <Icon className="h-4 w-4 text-[#6C63FF]" />
                                        <h3 className="atlas-heading mt-3 text-lg font-semibold">{value.title}</h3>
                                        <p className="mt-2 text-sm text-white/68">{value.description}</p>
                                    </article>
                                );
                            })}
                        </div>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
