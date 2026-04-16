"use client";

import emailjs from "emailjs-com";
import { Loader2, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Reveal } from "@/app/components/site/Reveal";
import { contactEmail, whatsappDisplay, whatsappUrl } from "@/app/components/site/site-data";

const contactSchema = z.object({
    name: z.string().min(2, "Ingresa tu nombre"),
    email: z.string().email("Ingresa un email valido"),
    company: z.string().optional(),
    service: z.string().min(1, "Selecciona un servicio"),
    message: z.string().min(12, "Cuéntanos un poco más sobre el proyecto"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const serviceOptions = [
    "Desarrollo web",
    "Automatizacion con IA",
    "Software personalizado",
    "SaaS",
    "Otro",
];

export function ContactSection() {
    const [isSending, setIsSending] = useState(false);
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
        mode: "onChange",
        defaultValues: {
            name: "",
            email: "",
            company: "",
            service: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormValues) => {
        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast.error("Configura las variables de EmailJS en .env.local");
            return;
        }

        setIsSending(true);

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    from_name: data.name,
                    from_email: data.email,
                    company: data.company ?? "",
                    service: data.service,
                    message: data.message,
                },
                publicKey
            );

            toast.success("Mensaje enviado. Te responderemos pronto.");
            reset();
        } catch {
            toast.error("No se pudo enviar el mensaje. Intenta nuevamente.");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <section id="contacto" className="atlas-section scroll-mt-28 pt-4">
            <div className="atlas-container">
                <Reveal>
                    <h2 className="atlas-heading text-3xl font-semibold sm:text-4xl">Hablemos de tu proyecto</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-white/72 sm:text-base">
                        Cuentanos tu objetivo y contexto. Te orientamos, evaluamos el alcance y te proponemos una
                        ruta de trabajo concreta.
                    </p>
                </Reveal>

                <div className="mt-8 grid gap-4 lg:grid-cols-[0.38fr_0.62fr]">
                    <Reveal>
                        <div className="space-y-3">
                            <a href={`mailto:${contactEmail}`} className="glass-card block rounded-2xl border p-5">
                                <Mail className="h-4 w-4 text-[#6C63FF]" />
                                <p className="mt-3 text-sm text-white/70">Email</p>
                                <p className="mt-1 font-medium">{contactEmail}</p>
                            </a>
                            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="glass-card block rounded-2xl border p-5">
                                <MessageCircle className="h-4 w-4 text-[#6C63FF]" />
                                <p className="mt-3 text-sm text-white/70">WhatsApp</p>
                                <p className="mt-1 font-medium">{whatsappDisplay}</p>
                            </a>

                            <article className="glass-card rounded-2xl border p-5">
                                <p className="text-sm font-medium text-white">Que pasa cuando nos escribes</p>
                                <ul className="mt-3 space-y-2 text-sm leading-6 text-white/70">
                                    <li>1. Revisamos tu objetivo y contexto de negocio.</li>
                                    <li>2. Te recomendamos el enfoque tecnico mas conveniente.</li>
                                    <li>3. Definimos alcance inicial y siguientes pasos.</li>
                                </ul>
                            </article>
                        </div>
                    </Reveal>

                    <Reveal delay={0.06}>
                        <form onSubmit={handleSubmit(onSubmit)} className="glass-card rounded-3xl border p-6 sm:p-7" noValidate>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <label className="space-y-2 text-sm">
                                    <span>Nombre</span>
                                    <input className="contact-input" type="text" {...register("name")} aria-label="Nombre" />
                                    {errors.name ? <p className="text-xs text-rose-300">{errors.name.message}</p> : null}
                                </label>

                                <label className="space-y-2 text-sm">
                                    <span>Email</span>
                                    <input className="contact-input" type="email" {...register("email")} aria-label="Email" />
                                    {errors.email ? <p className="text-xs text-rose-300">{errors.email.message}</p> : null}
                                </label>
                            </div>

                            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                                <label className="space-y-2 text-sm">
                                    <span>Empresa (opcional)</span>
                                    <input className="contact-input" type="text" {...register("company")} aria-label="Empresa" />
                                </label>

                                <label className="space-y-2 text-sm">
                                    <span>Servicio</span>
                                    <select className="contact-input" {...register("service")} aria-label="Servicio">
                                        <option value="">Selecciona un servicio</option>
                                        {serviceOptions.map((option) => (
                                            <option key={option} value={option}>
                                                {option}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.service ? <p className="text-xs text-rose-300">{errors.service.message}</p> : null}
                                </label>
                            </div>

                            <label className="mt-4 block space-y-2 text-sm">
                                <span>Mensaje</span>
                                <textarea
                                    className="contact-input min-h-36 resize-none"
                                    {...register("message")}
                                    aria-label="Mensaje"
                                    placeholder="Cuéntanos qué quieres construir y qué resultado esperas"
                                />
                                {errors.message ? <p className="text-xs text-rose-300">{errors.message.message}</p> : null}
                            </label>

                            <button
                                type="submit"
                                disabled={isSending}
                                className="button-primary mt-6 w-full px-5 py-3.5 text-sm disabled:cursor-not-allowed disabled:opacity-70"
                                aria-label="Enviar formulario"
                            >
                                {isSending ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Enviando...
                                    </>
                                ) : (
                                    "Solicitar orientacion"
                                )}
                            </button>
                        </form>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
