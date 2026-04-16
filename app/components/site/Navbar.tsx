"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { navItems } from "@/app/components/site/site-data";

export function Navbar() {
    const [open, setOpen] = useState(false);

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-transparent bg-[#0a0a0b]/72 backdrop-blur-xl">
            <div className="atlas-container">
                <div className="flex h-20 items-center justify-between gap-4">
                    <a href="#inicio" className="inline-flex items-center gap-3" aria-label="Ir al inicio">
                        <Image
                            src="/logo-atlas-ia.png.jpeg"
                            alt="Logo Atlas IA"
                            width={148}
                            height={42}
                            className="h-9 w-auto rounded-md border border-white/10 bg-white/[0.02] p-1"
                            priority
                        />
                        <span className="atlas-heading text-lg font-bold tracking-tight">Atlas IA</span>
                    </a>

                    <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 lg:flex">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="rounded-full px-4 py-2 text-sm text-white/75 hover:bg-white/6 hover:text-white"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 lg:flex">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/80">
                            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                            Disponible para proyectos
                        </span>
                        <a href="#contacto" className="button-primary px-5 py-2.5 text-sm" aria-label="Solicitar proyecto">
                            Cotizar proyecto
                        </a>
                    </div>

                    <button
                        type="button"
                        onClick={() => setOpen((prev) => !prev)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
                        aria-label={open ? "Cerrar menu" : "Abrir menu"}
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {open ? (
                    <div className="glass-card mb-3 rounded-2xl border p-4 lg:hidden">
                        <nav className="flex flex-col gap-2">
                            {navItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setOpen(false)}
                                    className="rounded-xl border border-white/10 px-3 py-2.5 text-sm text-white/80"
                                >
                                    {item.label}
                                </a>
                            ))}
                            <a
                                href="#contacto"
                                onClick={() => setOpen(false)}
                                className="button-primary mt-1 px-4 py-2.5 text-sm"
                                aria-label="Solicitar proyecto"
                            >
                                Cotizar proyecto
                            </a>
                        </nav>
                    </div>
                ) : null}
            </div>
        </header>
    );
}
