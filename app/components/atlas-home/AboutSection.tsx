import { Zap, TrendingUp, Target } from "lucide-react";
import Image from "next/image";
import Tilt from "react-parallax-tilt";
import { SectionTitle } from "./atoms";

const values = [
    {
        icon: Zap,
        title: "Ejecucion",
        text: "Convertimos ideas en entregables concretos con velocidad y foco.",
    },
    {
        icon: TrendingUp,
        title: "Escalabilidad",
        text: "Arquitecturas preparadas para crecer sin rehacer todo desde cero.",
    },
    {
        icon: Target,
        title: "Resultados",
        text: "Cada sprint se conecta con una metrica de negocio medible.",
    },
] as const;

export function AboutSection() {
    return (
        <section id="nosotros" className="atlas-section">
            <div className="atlas-container">
                <SectionTitle
                    label="Nosotros"
                    title="Construimos software con criterio de negocio"
                    subtitle="Somos una agencia chilena que une diseño, ingeniería y automatización para resolver problemas reales con impacto tangible."
                />

                <div className="mt-12 grid gap-6 lg:grid-cols-12">
                    <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] lg:col-span-5">
                        <Tilt
                            tiltMaxAngleX={10}
                            tiltMaxAngleY={10}
                            perspective={1000}
                            transitionSpeed={500}
                            glareEnable
                            glareMaxOpacity={0.2}
                            glareColor="#ffffff"
                            glarePosition="all"
                            className="relative h-[360px]"
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
                                alt="Equipo de Atlas IA"
                                fill
                                sizes="(max-width:1024px) 100vw, 40vw"
                                className="object-cover"
                            />
                        </Tilt>
                    </article>

                    <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 lg:col-span-7">
                        <p className="text-sm leading-8 text-white/70">
                            En Atlas IA nacimos para cerrar la brecha entre estrategia y ejecución digital. Vimos
                            empresas con grandes ideas, pero sin un partner técnico capaz de convertirlas en
                            productos robustos, rápidos y escalables. Hoy trabajamos con organizaciones que
                            buscan operar mejor, automatizar decisiones y acelerar crecimiento con soluciones
                            construidas con estándares globales.
                        </p>

                        <div className="mt-8 grid gap-3 sm:grid-cols-3">
                            {values.map(({ icon: Icon, title, text }) => (
                                <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                                    <Icon className="h-5 w-5 text-[#6C63FF]" />
                                    <h3 className="mt-3 font-medium text-white">{title}</h3>
                                    <p className="mt-1 text-xs leading-6 text-white/65">{text}</p>
                                </div>
                            ))}
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
