"use client";

import emailjs from "emailjs-com";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";

const formSchema = z.object({
    name: z.string().min(2, "Ingresa tu nombre"),
    email: z.string().email("Email invalido"),
    company: z.string().optional(),
    service: z.string().min(1, "Selecciona un servicio"),
    message: z.string().min(10, "Escribe al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof formSchema>;

const services = [
    "Desarrollo Web",
    "Automatizacion con IA",
    "Software Personalizado",
    "SaaS",
    "Consultoria",
] as const;

export function ContactSection() {
    const [serviceOpen, setServiceOpen] = useState(false);
    const serviceRef = useRef<HTMLDivElement>(null);

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<ContactFormData>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            company: "",
            service: "",
            message: "",
        },
        mode: "onChange",
    });

    const selectedService = watch("service");

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (serviceRef.current && !serviceRef.current.contains(e.target as Node)) {
                setServiceOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const onSubmit = async (values: ContactFormData) => {
        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            toast.error("Faltan variables de EmailJS en .env.local");
            return;
        }

        try {
            await emailjs.send(
                serviceId,
                templateId,
                {
                    name: values.name,
                    email: values.email,
                    company: values.company || "No especificada",
                    service: values.service,
                    message: values.message,
                },
                publicKey
            );

            toast.success("Mensaje enviado. Te responderemos pronto.");
            reset();
        } catch {
            toast.error("No pudimos enviar tu mensaje. Intenta nuevamente.");
        }
    };

    return (
        <section id="contacto" className="atlas-section">
            <div className="atlas-container grid gap-8 lg:grid-cols-12">
                <article className="lg:col-span-5">
                    <span className="atlas-label">Contacto</span>
                    <h2 className="atlas-heading mt-5 text-4xl font-semibold text-white sm:text-5xl">
                        Conversemos sobre tu proximo proyecto
                    </h2>
                    <p className="mt-4 text-base leading-7 text-white/70">
                        Escribenos y en menos de 24 horas te enviaremos una propuesta inicial.
                    </p>
                    <div className="mt-6 space-y-2 text-sm text-white/75">
                        <p>Email: contacto@atlasia.cl</p>
                        <p>WhatsApp: +56 9 5530 7960</p>
                        <p>Pais: Chile</p>
                    </div>
                </article>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="glass-card rounded-3xl p-6 lg:col-span-7"
                    aria-label="Formulario de contacto"
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs text-white/70" htmlFor="name">
                                Nombre
                            </label>
                            <input id="name" className="contact-input" {...register("name")} aria-invalid={!!errors.name} />
                            {errors.name ? <p className="mt-1 text-xs text-rose-300">{errors.name.message}</p> : null}
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs text-white/70" htmlFor="email">
                                Email
                            </label>
                            <input id="email" type="email" className="contact-input" {...register("email")} aria-invalid={!!errors.email} />
                            {errors.email ? <p className="mt-1 text-xs text-rose-300">{errors.email.message}</p> : null}
                        </div>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-xs text-white/70" htmlFor="company">
                                Empresa (opcional)
                            </label>
                            <input id="company" className="contact-input" {...register("company")} />
                        </div>

                        <div>
                            <label className="mb-1.5 block text-xs text-white/70" htmlFor="service">
                                Servicio
                            </label>
                            {/* hidden input para react-hook-form */}
                            <input type="hidden" {...register("service")} />
                            <div ref={serviceRef} className="relative">
                                <button
                                    type="button"
                                    onClick={() => setServiceOpen((v) => !v)}
                                    aria-haspopup="listbox"
                                    aria-expanded={serviceOpen}
                                    className={`contact-input flex items-center justify-between text-left ${selectedService ? "text-white" : "text-white/45"}`}
                                >
                                    <span>{selectedService || "Selecciona..."}</span>
                                    <ChevronDown className={`h-4 w-4 text-white/50 transition-transform ${serviceOpen ? "rotate-180" : ""}`} />
                                </button>
                                {serviceOpen && (
                                    <ul
                                        role="listbox"
                                        className="absolute z-50 mt-1 w-full overflow-hidden rounded-xl border border-white/10 bg-[#0f0f12] py-1 shadow-2xl"
                                    >
                                        {services.map((service) => (
                                            <li
                                                key={service}
                                                role="option"
                                                aria-selected={selectedService === service}
                                                onClick={() => {
                                                    setValue("service", service, { shouldValidate: true });
                                                    setServiceOpen(false);
                                                }}
                                                className={`cursor-pointer px-4 py-2.5 text-sm transition-colors hover:bg-white/10 ${selectedService === service ? "text-[#6C63FF]" : "text-white/85"}`}
                                            >
                                                {service}
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                            {errors.service ? <p className="mt-1 text-xs text-rose-300">{errors.service.message}</p> : null}
                        </div>
                    </div>

                    <div className="mt-4">
                        <label className="mb-1.5 block text-xs text-white/70" htmlFor="message">
                            Mensaje
                        </label>
                        <textarea
                            id="message"
                            rows={5}
                            className="contact-input resize-none"
                            {...register("message")}
                            aria-invalid={!!errors.message}
                        />
                        {errors.message ? <p className="mt-1 text-xs text-rose-300">{errors.message.message}</p> : null}
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="button-primary mt-6 inline-flex rounded-xl px-5 py-3 text-sm disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label="Enviar formulario"
                    >
                        {isSubmitting ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Enviando...
                            </>
                        ) : (
                            <>
                                <Send className="h-4 w-4" />
                                Enviar mensaje
                            </>
                        )}
                    </button>
                </form>
            </div>
        </section>
    );
}
