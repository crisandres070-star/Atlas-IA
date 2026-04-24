"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 140,
        damping: 28,
        restDelta: 0.001,
    });

    return (
        <motion.div
            aria-hidden
            className="fixed left-0 top-0 z-[9999] h-[2px] w-full origin-left bg-gradient-to-r from-[#6C63FF] to-[#00D4FF]"
            style={{ scaleX, boxShadow: "0 0 10px #6C63FF" }}
        />
    );
}
