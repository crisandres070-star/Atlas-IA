"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Menu, X, Truck } from "lucide-react";

const navLinks = [
    { label: "Servicios", href: "#flota" },
    { label: "Seguimiento", href: "#seguimiento" },
    { label: "Flota", href: "#flota" },
    { label: "Contacto", href: "#cotizacion" },
];

export function TLNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 28);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const closeMenu = () => setOpen(false);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
                    ? "border-b border-white/10 bg-[#020617]/85 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.05)]"
                    : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <a href="#inicio" className="flex items-center gap-2 text-white">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-300/30 bg-indigo-400/15">
                        <Truck className="h-4 w-4 text-indigo-200" />
                    </span>
                    <span className="font-display text-base font-semibold tracking-tight">TransLogic AI</span>
                </a>

                {/* Desktop links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                className="text-sm text-slate-300 transition hover:text-white"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop right side */}
                <div className="hidden items-center gap-4 md:flex">
                    {/* Live status */}
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                        </span>
                        Operacion en vivo
                    </span>
                    <a
                        href="#cotizacion"
                        className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl border border-white/25 bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900"
                    >
                        <span className="pointer-events-none absolute -left-16 top-0 h-full w-14 rotate-12 bg-gradient-to-r from-transparent via-white/80 to-transparent transition-transform duration-700 group-hover:translate-x-[240px]" />
                        Cotizar Envio
                        <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                </div>

                {/* Mobile trigger */}
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-slate-300 md:hidden"
                    aria-label="Abrir menu"
                >
                    {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
            </nav>

            {/* Mobile drawer */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        key="drawer"
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                        className="border-b border-white/10 bg-[#020617]/95 px-4 pb-5 pt-3 backdrop-blur-xl md:hidden"
                    >
                        <ul className="space-y-1">
                            {navLinks.map((link) => (
                                <li key={link.label}>
                                    <a
                                        href={link.href}
                                        onClick={closeMenu}
                                        className="block rounded-xl px-3 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            href="#cotizacion"
                            onClick={closeMenu}
                            className="mt-4 flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white"
                        >
                            Cotizar Envio
                            <ArrowRight className="h-4 w-4" />
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
