import { Reveal } from "@/app/components/site/Reveal";
import { stack } from "@/app/components/site/site-data";

export function StackSection() {
    const loop = [...stack, ...stack, ...stack];

    return (
        <section className="atlas-section pt-3">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">Stack tecnológico</h2>
                </Reveal>

                <Reveal className="mt-8 overflow-hidden rounded-3xl border border-white/10 py-4">
                    <div className="marquee-track gap-3">
                        {loop.map((item, index) => (
                            <span
                                key={`${item.label}-${index}`}
                                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/72"
                            >
                                {item.label}
                            </span>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
