import { SectionHeading } from "@/app/components/site/SectionHeading";
import { highlights } from "@/app/components/site/site-data";

export function AboutSection() {
    return (
        <section id="nosotros" className="scroll-mt-28 px-6 py-28 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Nosotros"
                    title="Atlas IA combina diseño, desarrollo e inteligencia artificial con visión empresarial"
                    description="Construimos presencia digital, automatizaciones y software con un estándar visual fuerte, estructura profesional y una lógica clara de crecimiento."
                />

                <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                    <article className="atlas-panel relative overflow-hidden rounded-[36px] p-8 sm:p-10">
                        <div className="absolute right-0 top-0 h-48 w-48 rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-cyan-rgb) / 0.1)" }} />

                        <span className="atlas-brand-badge relative inline-flex rounded-full px-3.5 py-1.5 text-[0.8rem] text-slate-100 sm:px-4 sm:py-2 sm:text-sm">
                            Empresa enfocada en soluciones modernas
                        </span>
                        <p className="relative mt-8 text-pretty text-lg leading-8 text-slate-200 sm:text-xl">
                            Atlas IA es una empresa enfocada en el desarrollo de soluciones
                            digitales modernas para empresas y emprendedores. Combinamos
                            desarrollo web, software personalizado e inteligencia artificial
                            para crear herramientas que mejoran la presencia digital,
                            optimizan procesos y abren nuevas oportunidades de crecimiento.
                        </p>

                        <div className="relative mt-10 grid gap-4 sm:grid-cols-3">
                            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                                <p className="font-display text-xl font-medium text-white">Web</p>
                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                    Sitios y experiencias digitales que transmiten nivel y convierten.
                                </p>
                            </div>
                            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                                <p className="font-display text-xl font-medium text-white">IA</p>
                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                    Automatización aplicada a procesos reales y mejora operativa.
                                </p>
                            </div>
                            <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                                <p className="font-display text-xl font-medium text-white">SaaS</p>
                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                    Base técnica lista para evolucionar hacia productos escalables.
                                </p>
                            </div>
                        </div>
                    </article>

                    <div className="grid gap-5">
                        {highlights.map((highlight) => {
                            const Icon = highlight.icon;

                            return (
                                <article
                                    key={highlight.title}
                                    className="atlas-card rounded-[30px] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/18"
                                >
                                    <div className="atlas-brand-icon flex h-14 w-14 items-center justify-center rounded-2xl">
                                        <Icon className="h-6 w-6" />
                                    </div>
                                    <h3 className="mt-6 font-display text-[1.65rem] font-medium text-white sm:text-2xl">
                                        {highlight.title}
                                    </h3>
                                    <p className="mt-4 text-base leading-7 text-slate-300">
                                        {highlight.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}