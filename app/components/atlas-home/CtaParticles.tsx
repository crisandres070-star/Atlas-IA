"use client";

import { useEffect, useRef } from "react";

type Dot = {
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    color: string;
};

const colors = ["rgba(108,99,255,0.7)", "rgba(0,212,255,0.6)", "rgba(255,255,255,0.45)"];

export function CtaParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const pointer = { x: -9999, y: -9999 };
        const dots: Dot[] = [];
        let raf = 0;

        const resize = () => {
            const rect = canvas.getBoundingClientRect();
            canvas.width = rect.width;
            canvas.height = rect.height;
        };

        resize();

        for (let i = 0; i < 50; i += 1) {
            dots.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.25,
                vy: (Math.random() - 0.5) * 0.25,
                r: 1.2 + Math.random() * 1.8,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }

        const onMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
        };

        const onLeave = () => {
            pointer.x = -9999;
            pointer.y = -9999;
        };

        const draw = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            dots.forEach((dot) => {
                const dx = dot.x - pointer.x;
                const dy = dot.y - pointer.y;
                const dist = Math.hypot(dx, dy);

                if (dist < 90) {
                    const force = (90 - dist) / 90;
                    dot.vx += (dx / (dist || 1)) * force * 0.08;
                    dot.vy += (dy / (dist || 1)) * force * 0.08;
                }

                dot.vx *= 0.98;
                dot.vy *= 0.98;
                dot.x += dot.vx;
                dot.y += dot.vy;

                if (dot.x < -20) dot.x = canvas.width + 20;
                if (dot.x > canvas.width + 20) dot.x = -20;
                if (dot.y < -20) dot.y = canvas.height + 20;
                if (dot.y > canvas.height + 20) dot.y = -20;

                ctx.beginPath();
                ctx.fillStyle = dot.color;
                ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
                ctx.fill();
            });

            raf = requestAnimationFrame(draw);
        };

        canvas.addEventListener("mousemove", onMove);
        canvas.addEventListener("mouseleave", onLeave);
        window.addEventListener("resize", resize);
        raf = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(raf);
            canvas.removeEventListener("mousemove", onMove);
            canvas.removeEventListener("mouseleave", onLeave);
            window.removeEventListener("resize", resize);
        };
    }, []);

    return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
