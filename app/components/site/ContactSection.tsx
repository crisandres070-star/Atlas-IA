"use client";

import type { FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { SectionHeading } from "@/app/components/site/SectionHeading";
import { contactMethods } from "@/app/components/site/site-data";

export function ContactSection() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        event.currentTarget.reset();
        setSubmitted(true);
    };

    return (
        <section id="contacto" className="scroll-mt-28 px-6 py-28 sm:py-32">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    eyebrow="Contacto"
                    title="Hablemos de la web, automatización o software que tu empresa necesita"
                    description="Deja tus datos y prepara una conversación enfocada en objetivos, alcance y propuesta tecnológica."
                />

                <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
                    <div className="space-y-5">
                        {contactMethods.map((method) => {
                            const Icon = method.icon;
                            const content = (
                                <article className="atlas-card rounded-[30px] p-6 transition duration-500 hover:-translate-y-1.5 hover:border-white/18">
                                    <div className="atlas-brand-icon flex h-12 w-12 items-center justify-center rounded-2xl">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <p className="mt-5 text-sm uppercase tracking-[0.28em] text-slate-500">
                                        {method.label}
                                    </p>
                                    <p className="mt-3 font-display text-[1.65rem] font-semibold text-white sm:text-2xl">
                                        {method.value}
                                    </p>
                                    <p className="mt-3 text-sm leading-7 text-slate-400">{method.note}</p>
                                </article>
                            );

                            if (!method.href) {
                                return <div key={method.label}>{content}</div>;
                            }

                            return (
                                <a
                                    key={method.label}
                                    href={method.href}
                                    target={method.external ? "_blank" : undefined}
                                    rel={method.external ? "noreferrer" : undefined}
                                    className="block"
                                >
                                    {content}
                                </a>
                            );
                        })}

                        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6 text-sm leading-7 text-slate-300">
                            Primera respuesta enfocada en alcance, tiempos y mejor alternativa
                            técnica para tu proyecto.
                        </div>
                    </div>

                    <div className="atlas-panel rounded-[36px] p-7 sm:p-8">
                        <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                            <div>
                                <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                    Formulario
                                </p>
                                <h3 className="mt-2 font-display text-[1.65rem] font-medium text-white sm:text-2xl">
                                    Solicita tu proyecto
                                </h3>
                            </div>
                            <span className="atlas-brand-badge rounded-full px-2.5 py-1 text-[0.68rem] font-medium text-slate-100 sm:px-3 sm:text-xs">
                                Preparado para integrar
                            </span>
                        </div>

                        <form className="mt-8 grid gap-5" onSubmit={handleSubmit}>
                            <div className="grid gap-5 sm:grid-cols-2">
                                <label className="space-y-2">
                                    <span className="text-sm font-medium text-slate-200">Nombre</span>
                                    <input
                                        className="contact-input"
                                        type="text"
                                        name="name"
                                        placeholder="Tu nombre"
                                        required
                                    />
                                </label>

                                <label className="space-y-2">
                                    <span className="text-sm font-medium text-slate-200">Correo</span>
                                    <input
                                        className="contact-input"
                                        type="email"
                                        name="email"
                                        placeholder="tu@empresa.com"
                                        required
                                    />
                                </label>
                            </div>

                            <label className="space-y-2">
                                <span className="text-sm font-medium text-slate-200">Empresa</span>
                                <input
                                    className="contact-input"
                                    type="text"
                                    name="company"
                                    placeholder="Nombre de tu empresa"
                                />
                            </label>

                            <label className="space-y-2">
                                <span className="text-sm font-medium text-slate-200">Mensaje</span>
                                <textarea
                                    className="contact-input min-h-36 resize-none"
                                    name="message"
                                    placeholder="Cuéntanos qué necesitas, qué problema quieres resolver o qué tipo de proyecto quieres lanzar."
                                    required
                                />
                            </label>

                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <button
                                    type="submit"
                                    className="atlas-button-primary inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-[0.92rem] font-semibold transition hover:-translate-y-0.5 sm:px-6 sm:py-3.5 sm:text-sm"
                                >
                                    Enviar consulta
                                    <ArrowRight className="h-4 w-4" />
                                </button>

                                <p className="max-w-md text-sm leading-7 text-slate-400">
                                    {submitted
                                        ? "Gracias. El formulario quedó listo como punto de contacto y puede conectarse después a email, CRM o backend."
                                        : "Formulario visual listo para conectarse después a correo, CRM o automatización."}
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}