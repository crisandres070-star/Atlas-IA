"use client";

import { motion } from "framer-motion";
import { useState, useTransition } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

import { submitQuote } from "@/app/actions/quote";

type FormState = {
    name: string;
    email: string;
    phone: string;
    service: string;
    details: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
    name: "",
    email: "",
    phone: "",
    service: "",
    details: "",
};

export function QuoteForm() {
    const [form, setForm] = useState<FormState>(initialState);
    const [errors, setErrors] = useState<FormErrors>({});
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const validate = (): FormErrors => {
        const nextErrors: FormErrors = {};

        if (!form.name.trim()) nextErrors.name = "Ingresa el nombre de contacto.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Correo invalido.";
        if (!/^\+?[0-9\s-]{7,15}$/.test(form.phone)) nextErrors.phone = "Telefono invalido.";
        if (!form.service) nextErrors.service = "Selecciona un servicio.";
        if (form.details.trim().length < 20) nextErrors.details = "Describe tu operacion en al menos 20 caracteres.";

        return nextErrors;
    };

    const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const nextErrors = validate();
        setErrors(nextErrors);
        setIsSubmitted(false);
        setServerError(null);

        if (Object.keys(nextErrors).length > 0) return;

        startTransition(async () => {
            const result = await submitQuote(form);
            if (result.ok) {
                setIsSubmitted(true);
                setForm(initialState);
            } else {
                setServerError(result.error);
            }
        });
    };

    const updateField = (key: keyof FormState, value: string) => {
        setForm((prev) => ({ ...prev, [key]: value }));
        if (errors[key]) {
            setErrors((prev) => ({ ...prev, [key]: undefined }));
        }
    };

    return (
        <section id="cotizacion" className="bg-[#020617] py-24">
            <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="lg:col-span-5"
                >
                    <span className="text-xs tracking-[0.16em] text-slate-400 uppercase">Cotizacion express</span>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                        Cotiza tu Operacion de Transporte
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                        Comparte volumen, destino y condiciones de carga. Te enviamos una propuesta tecnica en menos de 24 horas.
                    </p>
                    <div className="mt-8 space-y-3 text-sm text-slate-400">
                        {[
                            "Respuesta en menos de 24 horas habiles",
                            "Propuesta sin costo ni compromiso",
                            "Cobertura nacional e internacional",
                        ].map((item) => (
                            <p key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-300" />
                                {item}
                            </p>
                        ))}
                    </div>
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: 0.05, ease: "easeOut" }}
                    onSubmit={onSubmit}
                    className="space-y-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg sm:p-8 lg:col-span-7"
                    noValidate
                >
                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Nombre"
                            value={form.name}
                            onChange={(value) => updateField("name", value)}
                            placeholder="Tu nombre"
                            error={errors.name}
                        />
                        <Field
                            label="Email"
                            value={form.email}
                            onChange={(value) => updateField("email", value)}
                            placeholder="empresa@correo.com"
                            error={errors.email}
                            type="email"
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <Field
                            label="Telefono"
                            value={form.phone}
                            onChange={(value) => updateField("phone", value)}
                            placeholder="+56 9 1234 5678"
                            error={errors.phone}
                        />
                        <div>
                            <label className="mb-2 block text-sm text-slate-200">Servicio</label>
                            <select
                                value={form.service}
                                onChange={(event) => updateField("service", event.target.value)}
                                className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-300"
                            >
                                <option value="">Seleccionar</option>
                                <option value="Carga Pesada">Carga Pesada</option>
                                <option value="Refrigerados">Refrigerados</option>
                                <option value="Last Mile">Last Mile</option>
                            </select>
                            {errors.service ? <p className="mt-1 text-xs text-rose-300">{errors.service}</p> : null}
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm text-slate-200">Detalle de la carga</label>
                        <textarea
                            value={form.details}
                            onChange={(event) => updateField("details", event.target.value)}
                            placeholder="Origen, destino, tonelaje, tipo de carga y fecha estimada..."
                            rows={5}
                            className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-300"
                        />
                        {errors.details ? <p className="mt-1 text-xs text-rose-300">{errors.details}</p> : null}
                    </div>

                    <button
                        type="submit"
                        disabled={isPending}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200/30 bg-indigo-400/20 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-400/30 disabled:opacity-60"
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="h-4 w-4 animate-spin" />
                                Enviando...
                            </>
                        ) : (
                            "Enviar cotizacion"
                        )}
                    </button>

                    {isSubmitted ? (
                        <p className="flex items-center gap-2 text-sm text-emerald-300">
                            <CheckCircle2 className="h-4 w-4" />
                            Solicitud enviada. El equipo de TransLogic AI te contactara pronto.
                        </p>
                    ) : null}
                    {serverError ? (
                        <p className="text-sm text-rose-300">{serverError}</p>
                    ) : null}
                </motion.form>
            </div>
        </section>
    );
}

type FieldProps = {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    error?: string;
    type?: "text" | "email";
};

function Field({ label, value, onChange, placeholder, error, type = "text" }: FieldProps) {
    return (
        <div>
            <label className="mb-2 block text-sm text-slate-200">{label}</label>
            <input
                type={type}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                className="w-full rounded-xl border border-white/15 bg-slate-900/80 px-3 py-2.5 text-sm text-slate-100 outline-none focus:border-indigo-300"
            />
            {error ? <p className="mt-1 text-xs text-rose-300">{error}</p> : null}
        </div>
    );
}
