"use client";

import { useMemo, useState } from "react";
import { CountUp, SectionReveal } from "./atoms";
import { statItems } from "./content";

type Particle = {
    left: string;
    delay: string;
    duration: string;
};

function StatConfetti({ active }: { active: boolean }) {
    const particles = useMemo<Particle[]>(
        () =>
            Array.from({ length: 10 }, (_, idx) => ({
                left: `${8 + idx * 8}%`,
                delay: `${idx * 0.04}s`,
                duration: `${0.8 + (idx % 4) * 0.15}s`,
            })),
        []
    );

    if (!active) return null;

    return (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {particles.map((p, i) => (
                <span
                    key={`${p.left}-${i}`}
                    className="stat-particle"
                    style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}
                />
            ))}
        </div>
    );
}

export function StatsBand() {
    const [completed, setCompleted] = useState<boolean[]>(() => statItems.map(() => false));

    const markDone = (index: number) => {
        setCompleted((prev) => {
            if (prev[index]) return prev;
            const next = [...prev];
            next[index] = true;
            return next;
        });
    };

    return (
        <section className="atlas-section relative border-y border-white/10 bg-transparent py-12">
            <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-0"
                style={{
                    background:
                        "radial-gradient(ellipse 60% 40% at 50% 50%, #00D4FF08 0%, transparent 70%)",
                }}
            />
            <SectionReveal className="atlas-container relative z-[1]">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {statItems.map((stat, idx) => (
                        <article key={stat.label} className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur-[20px]">
                            <StatConfetti active={completed[idx]} />
                            <p className="font-display text-3xl font-semibold text-white sm:text-4xl">
                                <CountUp value={stat.value} suffix={stat.suffix} onComplete={() => markDone(idx)} />
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/55">{stat.label}</p>
                        </article>
                    ))}
                </div>
            </SectionReveal>
        </section>
    );
}
