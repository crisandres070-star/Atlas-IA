import Image from "next/image";
import { Star } from "lucide-react";

import { Reveal } from "@/app/components/site/Reveal";
import { testimonials } from "@/app/components/site/site-data";

export function TestimonialsSection() {
    return (
        <section className="atlas-section pt-3">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">Testimonios</h2>
                </Reveal>

                <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible">
                    {testimonials.map((item, index) => (
                        <Reveal key={item.name} delay={index * 0.06} className="min-w-[85%] snap-start sm:min-w-[64%] md:min-w-0">
                            <article className="glass-card glass-card-hover h-full rounded-2xl border p-5">
                                <div className="flex items-center gap-3">
                                    <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10">
                                        <Image
                                            src={item.avatar}
                                            alt={`Avatar de ${item.name}`}
                                            fill
                                            className="object-cover"
                                            sizes="44px"
                                        />
                                    </div>
                                    <div>
                                        <p className="font-medium">{item.name}</p>
                                    </div>
                                </div>

                                <p className="mt-4 text-sm leading-7 text-white/74">“{item.quote}”</p>

                                <div className="mt-5 flex items-center gap-1.5 text-[#6C63FF]">
                                    {Array.from({ length: 5 }).map((_, star) => (
                                        <Star key={star} className="h-4 w-4 fill-current" />
                                    ))}
                                </div>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
