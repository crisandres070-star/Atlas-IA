"use client";

import { useEffect, useRef } from "react";

export function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null);
    const ringRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!dotRef.current || !ringRef.current) return;

        const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const ring = { x: pointer.x, y: pointer.y };
        let rafId = 0;

        const move = (e: MouseEvent) => {
            pointer.x = e.clientX;
            pointer.y = e.clientY;
        };

        const hoverTargets = "a, button, [role='button'], input, select, textarea";

        const onHoverIn = (e: Event) => {
            const target = e.target as Element | null;
            if (!target?.closest(hoverTargets)) return;
            ringRef.current?.classList.add("cursor-ring-active");
        };

        const onHoverOut = (e: Event) => {
            const target = e.target as Element | null;
            if (!target?.closest(hoverTargets)) return;
            ringRef.current?.classList.remove("cursor-ring-active");
        };

        const animate = () => {
            if (!dotRef.current || !ringRef.current) return;
            ring.x += (pointer.x - ring.x) * 0.1;
            ring.y += (pointer.y - ring.y) * 0.1;

            dotRef.current.style.transform = `translate3d(${pointer.x - 4}px, ${pointer.y - 4}px, 0)`;
            ringRef.current.style.transform = `translate3d(${ring.x - 20}px, ${ring.y - 20}px, 0)`;
            rafId = requestAnimationFrame(animate);
        };

        window.addEventListener("mousemove", move, { passive: true });
        document.addEventListener("mouseover", onHoverIn);
        document.addEventListener("mouseout", onHoverOut);
        rafId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener("mousemove", move);
            document.removeEventListener("mouseover", onHoverIn);
            document.removeEventListener("mouseout", onHoverOut);
        };
    }, []);

    return (
        <>
            <div className="custom-cursor-dot" ref={dotRef} aria-hidden />
            <div className="custom-cursor-ring" ref={ringRef} aria-hidden />
        </>
    );
}
