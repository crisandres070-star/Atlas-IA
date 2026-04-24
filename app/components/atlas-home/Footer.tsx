import { Github, Instagram, Linkedin } from "lucide-react";
import Link from "next/link";

const footerColumns = [
    {
        title: "Servicios",
        links: [
            { label: "Desarrollo Web", href: "#servicios" },
            { label: "Automatizacion IA", href: "#servicios" },
            { label: "Software a medida", href: "#servicios" },
        ],
    },
    {
        title: "Empresa",
        links: [
            { label: "Portafolio", href: "#portafolio" },
            { label: "Proceso", href: "#proceso" },
            { label: "Nosotros", href: "#nosotros" },
        ],
    },
    {
        title: "Contacto",
        links: [
            { label: "contacto@atlasia.cl", href: "mailto:contacto@atlasia.cl" },
            { label: "+56 9 5530 7960", href: "https://wa.me/56955307960" },
            { label: "atlas-ia.vercel.app", href: "https://atlas-ia.vercel.app" },
        ],
    },
] as const;

export function Footer() {
    return (
        <footer className="border-t border-white/10 bg-transparent py-12">
            <div className="atlas-container grid gap-10 md:grid-cols-2 lg:grid-cols-12">
                <div className="lg:col-span-4">
                    <p className="font-display text-2xl font-semibold text-white">Atlas IA</p>
                    <p className="mt-3 max-w-sm text-sm leading-7 text-white/65">
                        Agencia de desarrollo web, software e IA en Chile. Diseñamos productos digitales de nivel global.
                    </p>
                    <div className="mt-5 flex items-center gap-2">
                        <a aria-label="LinkedIn" href="https://www.linkedin.com" className="social-icon rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white">
                            <Linkedin className="h-4 w-4" />
                        </a>
                        <a aria-label="Instagram" href="https://www.instagram.com" className="social-icon rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white">
                            <Instagram className="h-4 w-4" />
                        </a>
                        <a aria-label="GitHub" href="https://github.com" className="social-icon rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 hover:text-white">
                            <Github className="h-4 w-4" />
                        </a>
                    </div>
                </div>

                <div className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
                    {footerColumns.map((column) => (
                        <div key={column.title}>
                            <h3 className="text-sm font-semibold text-white">{column.title}</h3>
                            <ul className="mt-3 space-y-2">
                                {column.links.map((link) => (
                                    <li key={link.label}>
                                        <Link href={link.href} className="text-sm text-white/65 hover:text-white">
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            <div className="atlas-container mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/50 sm:flex-row sm:items-center">
                <p>© 2026 Atlas IA. Todos los derechos reservados.</p>
                <p>Hecho con ❤ en Chile</p>
            </div>
        </footer>
    );
}
