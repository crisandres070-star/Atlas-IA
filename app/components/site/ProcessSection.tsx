import { SectionHeading } from "@/app/components/site/SectionHeading";
import { processSteps } from "@/app/components/site/site-data";

export function ProcessSection() {
    return (
        <section id="proceso" className="scroll-mt-28 px-6 py-28 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Proceso"
                    title="Cómo trabajamos para convertir una idea en un activo digital serio"
                    description="Nuestro proceso busca claridad, buena ejecución y resultados que puedan presentarse con seguridad frente a clientes, socios o equipos internos."
                    align="center"
                />

                <div className="relative">
                    <div
                        className="absolute left-1/2 top-14 hidden h-px w-[calc(100%-8rem)] -translate-x-1/2 lg:block"
                        style={{ background: "linear-gradient(90deg, transparent, rgb(var(--atlas-brand-cyan-rgb) / 0.18), rgb(var(--atlas-brand-blue-rgb) / 0.14), rgb(var(--atlas-brand-violet-rgb) / 0.18), transparent)" }}
                    />

                    <div className="grid gap-6 lg:grid-cols-4">
                        {processSteps.map((step, index) => {
                            const Icon = step.icon;

                            return (
                                <article
                                    key={step.title}
                                    className="atlas-card relative rounded-[30px] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/18"
                                >
                                    <div className="relative z-10 flex items-center gap-4">
                                        <span className="atlas-brand-badge flex h-12 w-12 items-center justify-center rounded-2xl font-display text-lg font-semibold text-slate-100">
                                            0{index + 1}
                                        </span>
                                        <span className="atlas-brand-icon flex h-12 w-12 items-center justify-center rounded-2xl text-white">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                    </div>

                                    <p className="mt-8 text-[0.68rem] uppercase tracking-[0.28em] text-slate-500">
                                        Paso 0{index + 1}
                                    </p>
                                    <h3 className="mt-3 text-balance font-display text-[1.65rem] font-medium text-white sm:text-2xl">
                                        {step.title}
                                    </h3>
                                    <p className="mt-4 text-base leading-7 text-slate-300">
                                        {step.description}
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