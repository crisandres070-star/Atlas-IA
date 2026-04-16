"use client";

import { animate, motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

type CountUpStatProps = {
    value: number;
    label: string;
    prefix?: string;
    suffix?: string;
};

export function CountUpStat({ value, label, prefix = "", suffix = "" }: CountUpStatProps) {
    const ref = useRef<HTMLDivElement | null>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });
    const count = useMotionValue(0);
    const rounded = useTransform(count, (latest) => Math.round(latest));

    useEffect(() => {
        if (!inView) {
            return;
        }

        const controls = animate(count, value, { duration: 1.1, ease: "easeOut" });
        return () => controls.stop();
    }, [count, inView, value]);

    return (
        <div ref={ref} className="text-center sm:text-left">
            <p className="atlas-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                {prefix}
                <motion.span>{rounded}</motion.span>
                {suffix}
            </p>
            <p className="mt-1 text-sm uppercase tracking-[0.2em] text-white/60">{label}</p>
        </div>
    );
}
