import { Truck, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
    Servicios: ["Carga Pesada", "Refrigerados", "Last Mile", "Cotizar Envio"],
    Empresa: ["Nosotros", "Flota", "Operaciones", "Contacto"],
    Legal: ["Privacidad", "Terminos de uso", "Cookies"],
};

export function TLFooter() {
    return (
        <footer className="border-t border-white/10 bg-[#020617]">
            <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
                    {/* Brand block */}
                    <div className="lg:col-span-4">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-300/30 bg-indigo-400/15">
                                <Truck className="h-4 w-4 text-indigo-200" />
                            </span>
                            <span className="font-display text-lg font-semibold text-white">TransLogic AI</span>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-slate-400">
                            Soluciones de logistica y transporte de carga con inteligencia artificial para empresas
                            que exigen precision, velocidad y trazabilidad total.
                        </p>
                        <div className="mt-6 space-y-2.5 text-sm text-slate-400">
                            <p className="flex items-center gap-2">
                                <Mail className="h-3.5 w-3.5 text-indigo-300" />
                                contacto@translogic-ai.com
                            </p>
                            <p className="flex items-center gap-2">
                                <Phone className="h-3.5 w-3.5 text-indigo-300" />
                                +56 2 1234 5678
                            </p>
                            <p className="flex items-center gap-2">
                                <MapPin className="h-3.5 w-3.5 text-indigo-300" />
                                Santiago, Chile
                            </p>
                        </div>
                    </div>

                    {/* Nav columns */}
                    {Object.entries(footerLinks).map(([category, links]) => (
                        <div key={category} className="lg:col-span-2">
                            <h3 className="text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
                                {category}
                            </h3>
                            <ul className="mt-4 space-y-3">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-slate-400 transition hover:text-slate-200"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Status card */}
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 lg:col-span-2">
                        <p className="text-xs tracking-[0.14em] text-slate-400 uppercase">Estado operativo</p>
                        <div className="mt-4 space-y-2.5">
                            {[
                                { label: "Rastreo GPS", ok: true },
                                { label: "Control Temp.", ok: true },
                                { label: "Portal Web", ok: true },
                            ].map((item) => (
                                <div key={item.label} className="flex items-center justify-between text-xs">
                                    <span className="text-slate-300">{item.label}</span>
                                    <span
                                        className={`rounded-full px-2 py-0.5 ${item.ok
                                                ? "bg-emerald-400/15 text-emerald-300"
                                                : "bg-rose-400/15 text-rose-300"
                                            }`}
                                    >
                                        {item.ok ? "Activo" : "Fallo"}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
                    <p className="text-xs text-slate-500">
                        © {new Date().getFullYear()} TransLogic AI. Todos los derechos reservados.
                    </p>
                    <p className="text-xs text-slate-500">
                        Desarrollado por{" "}
                        <a
                            href="https://atlas-ia.vercel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-300 hover:underline"
                        >
                            Atlas IA
                        </a>
                    </p>
                </div>
            </div>
        </footer>
    );
}
