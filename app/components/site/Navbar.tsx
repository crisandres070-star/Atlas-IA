"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useState } from "react";

import { BrandLogo } from "@/app/components/site/BrandLogo";
import { navItems } from "@/app/components/site/site-data";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-5">
            <div className="mx-auto max-w-7xl">
                <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.82),rgba(6,11,23,0.92))] shadow-[0_30px_90px_-44px_rgba(2,6,23,0.96)] backdrop-blur-2xl sm:rounded-[34px]">
                    <div className="absolute -left-10 top-0 h-28 w-28 rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-cyan-rgb) / 0.08)" }} />
                    <div className="absolute -bottom-10 right-8 h-28 w-28 rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-violet-rgb) / 0.1)" }} />
                    <div className="absolute inset-x-0 top-0 h-px" style={{ background: "linear-gradient(90deg, transparent, rgb(var(--atlas-brand-cyan-rgb) / 0.66), rgb(var(--atlas-brand-violet-rgb) / 0.52), transparent)" }} />
                    <div className="relative flex items-center justify-between gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4">
                        <a href="#inicio" onClick={closeMenu} className="flex min-w-0 max-w-[calc(100%-3.5rem)] items-center gap-3">
                            <BrandLogo mode="navbar" />
                        </a>

                        <nav className="hidden items-center gap-1 rounded-full border border-white/8 bg-white/[0.045] p-1 md:flex">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="rounded-full px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/8 hover:text-white"
                                >
                                    {item.label}
                                </a>
                            ))}
                        </nav>

                        <div className="hidden items-center gap-3 md:flex">
                            <span className="atlas-brand-badge inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-100">
                                <span className="atlas-brand-dot h-2 w-2 rounded-full" />
                                Disponible para proyectos
                            </span>
                            <a
                                href="#contacto"
                                className="atlas-button-primary inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                            >
                                Solicitar proyecto
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>

                        <button
                            type="button"
                            aria-label={isOpen ? "Cerrar navegación" : "Abrir navegación"}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-[18px] border border-white/10 bg-white/5 text-slate-100 md:hidden sm:h-11 sm:w-11 sm:rounded-2xl"
                            onClick={() => setIsOpen((current) => !current)}
                        >
                            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        </button>
                    </div>
                </div>

                {isOpen ? (
                    <div className="mt-2.5 overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.92),rgba(6,11,23,0.96))] p-3.5 shadow-[0_24px_80px_-40px_rgba(2,6,23,0.9)] backdrop-blur-2xl md:hidden sm:mt-3 sm:rounded-[28px] sm:p-4">
                        <nav className="flex flex-col gap-3">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={closeMenu}
                                    className="rounded-2xl border border-white/8 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="#contacto"
                                onClick={closeMenu}
                                className="atlas-button-primary mt-2 inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold"
                            >
                                Solicitar proyecto
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </nav>
                    </div>
                ) : null}
            </div>
        </header>
    );
}