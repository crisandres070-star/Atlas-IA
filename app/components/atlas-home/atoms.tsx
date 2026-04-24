"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export function SectionReveal({
    children,
    className,
    amount = 0.1,
}: {
    children: React.ReactNode;
    className?: string;
    amount?: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, amount });

    return (
        <motion.div
            ref={ref}
            className={className}
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ type: "spring", stiffness: 72, damping: 14 }}
        >
            {children}
        </motion.div>
    );
}

export function CountUp({
    value,
    suffix = "",
    onComplete,
}: {
    value: number;
    suffix?: string;
    onComplete?: () => void;
}) {
    const ref = useRef<HTMLSpanElement>(null);
    const [displayValue, setDisplayValue] = useState(0);
    const inView = useInView(ref, { once: true, amount: 0.1 });

    useEffect(() => {
        if (!inView) return;
        const start = performance.now();
        const duration = 1300;

        const frame = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplayValue(Math.floor(value * eased));
            if (p < 1) requestAnimationFrame(frame);
            else onComplete?.();
        };

        requestAnimationFrame(frame);
    }, [inView, value]);

    return (
        <span ref={ref}>
            {displayValue}
            {suffix}
        </span>
    );
}

export function SectionTitle({
    label,
    title,
    subtitle,
}: {
    label: string;
    title: string;
    subtitle: string;
}) {
    return (
        <SectionReveal className="mx-auto max-w-3xl text-center">
            <span className="atlas-label">{label}</span>
            <h2 className="atlas-heading mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl">
                {title}
            </h2>
            <p className="mt-4 text-base leading-7 text-white/65 sm:text-lg">{subtitle}</p>
        </SectionReveal>
    );
}
