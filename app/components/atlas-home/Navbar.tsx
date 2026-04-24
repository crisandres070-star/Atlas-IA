"use client";

import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "./content";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    const handleSectionNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const target = document.querySelector(href);
        if (!target) return;
        document.body.classList.add("section-transitioning");
        window.setTimeout(() => document.body.classList.remove("section-transitioning"), 320);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setOpen(false);
    };

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled ? "bg-[#0a0a0bcc] backdrop-blur-xl border-b border-white/10" : "bg-transparent"
                }`}
        >
            <div className="atlas-container flex h-20 items-center justify-between">
                <Link href="#inicio" className="flex items-center" aria-label="Ir al inicio de Atlas IA">
                    <Image src="/branding/atlas-ia-logo-horizontal.png" alt="Atlas IA" width={170} height={48} className="object-contain" priority />
                </Link>

                <nav className="hidden items-center gap-7 md:flex" aria-label="Navegacion principal">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="nav-link text-sm text-white/72 hover:text-white"
                            onClick={(e) => handleSectionNav(e, item.href)}
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden items-center gap-4 md:flex">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                        <span className="relative flex h-2 w-2">
                            <span className="status-dot-ping absolute h-full w-full animate-ping rounded-full opacity-75" />
                            <span className="status-dot relative h-2 w-2 rounded-full" />
                        </span>
                        Disponible para proyectos
                    </span>
                    <Link
                        href="#contacto"
                        className="button-primary ripple-btn rounded-xl px-5 py-2.5 text-sm"
                        aria-label="Solicitar proyecto"
                        onClick={(e) => handleSectionNav(e, "#contacto")}
                    >
                        Solicitar proyecto
                    </Link>
                </div>

                <button
                    onClick={() => setOpen((v) => !v)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 md:hidden"
                    aria-label={open ? "Cerrar menu" : "Abrir menu"}
                >
                    {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
            </div>

            {open ? (
                <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="border-t border-white/10 bg-[#0a0a0bf2] px-4 pb-5 pt-4 backdrop-blur-xl md:hidden"
                >
                    <nav className="flex flex-col gap-3" aria-label="Navegacion movil">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="nav-link rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/75"
                                onClick={(e) => handleSectionNav(e, item.href)}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href="#contacto"
                            className="button-primary ripple-btn mt-2 rounded-lg px-4 py-2 text-center text-sm"
                            onClick={(e) => handleSectionNav(e, "#contacto")}
                        >
                            Solicitar proyecto
                        </Link>
                    </nav>
                </motion.div>
            ) : null}
        </header>
    );
}
