import { CountUpStat } from "@/app/components/site/CountUpStat";
import { Reveal } from "@/app/components/site/Reveal";
import { stats } from "@/app/components/site/site-data";

export function StatsSection() {
    return (
        <section className="atlas-section pt-0">
            <div className="atlas-container">
                <Reveal className="glass-card rounded-3xl border px-5 py-7 sm:px-8 sm:py-9">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((item) => (
                            <CountUpStat
                                key={item.label}
                                value={item.value}
                                label={item.label}
                                prefix={item.prefix}
                                suffix={item.suffix}
                            />
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
}
