import { Star } from "lucide-react";
import Image from "next/image";
import { SectionTitle } from "./atoms";
import { testimonials } from "./content";

export function TestimonialsSection() {
    return (
        <section className="atlas-section relative bg-transparent">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 70% 50% at 50% 50%, #FF63A508 0%, transparent 70%)",
                }}
            />
            <div className="atlas-container relative z-[1]">
                <SectionTitle
                    label="Testimonios"
                    title="Lo que dicen nuestros clientes"
                    subtitle="Relaciones de largo plazo basadas en calidad técnica, comunicación clara y resultados visibles."
                />

                <div className="mt-12 flex snap-x gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-3 md:overflow-visible">
                    {testimonials.map((item, idx) => (
                        <article
                            key={item.name}
                            className={`floating-card floating-card-${idx + 1} min-w-[86%] snap-start rounded-2xl border border-white/10 bg-white/[0.03] p-5 md:min-w-0`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/15">
                                    <Image src={item.avatar} alt={item.name} fill sizes="44px" className="object-cover" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.name}</p>

                                </div>
                            </div>
                            <p className="mt-4 text-sm leading-7 text-white/70">“{item.text}”</p>
                            <div className="mt-4 flex items-center gap-1">
                                {[1, 2, 3, 4, 5].map((v) => (
                                    <Star key={v} className="h-3.5 w-3.5 fill-[#6C63FF] text-[#6C63FF]" />
                                ))}
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
