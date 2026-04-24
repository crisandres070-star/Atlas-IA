"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { fleetServices } from "@/app/components/translogic/data";

export function FleetBento() {
    return (
        <section id="flota" className="bg-[#020617] py-24">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                >
                    <h2 className="font-display text-3xl font-semibold tracking-tight text-slate-100 sm:text-4xl">
                        Flota Especializada
                    </h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                        Cobertura completa para transporte corporativo con activos preparados para escenarios de alta exigencia.
                    </p>
                </motion.div>

                <div className="mt-10 grid gap-4 lg:grid-cols-12">
                    {fleetServices.map((service, index) => {
                        const Icon = service.icon;
                        const cardClass =
                            index === 0
                                ? "lg:col-span-7"
                                : index === 1
                                    ? "lg:col-span-5"
                                    : "lg:col-span-12";

                        return (
                            <motion.article
                                key={service.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
                                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg ${cardClass}`}
                            >
                                <Image
                                    src={service.image}
                                    alt={service.title}
                                    width={1400}
                                    height={900}
                                    sizes="(max-width: 1024px) 100vw, 50vw"
                                    className="h-56 w-full object-cover sm:h-64"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent" />

                                <div className="relative p-6">
                                    <div className="flex items-center justify-between">
                                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-indigo-200">
                                            <Icon className="h-5 w-5" />
                                        </span>
                                        <span className="text-xs tracking-[0.14em] text-slate-300 uppercase">Servicio de flota</span>
                                    </div>

                                    <h3 className="mt-4 text-2xl font-semibold text-slate-100">{service.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-300">{service.description}</p>

                                    <div className="mt-5 flex flex-wrap gap-2">
                                        {service.specs.map((spec) => (
                                            <span
                                                key={spec}
                                                className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-slate-200"
                                            >
                                                {spec}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
