import Image from "next/image";
import { Github, Instagram, Linkedin } from "lucide-react";

import { contactEmail, whatsappDisplay, whatsappUrl } from "@/app/components/site/site-data";

export function Footer() {
    return (
        <footer className="border-t border-white/10 py-14">
            <div className="atlas-container grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Image
                        src="/logo-atlas-ia.png.jpeg"
                        alt="Logo Atlas IA"
                        width={186}
                        height={56}
                        className="h-10 w-auto rounded-md border border-white/10 bg-white/[0.02] p-1"
                    />
                    <p className="mt-3 max-w-xs text-sm leading-7 text-white/68">
                        Agencia de desarrollo web, software e inteligencia artificial en Chile.
                    </p>
                </div>

                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Empresa</p>
                    <ul className="mt-3 space-y-2 text-sm text-white/75">
                        <li>
                            <a href="#servicios">Servicios</a>
                        </li>
                        <li>
                            <a href="#portafolio">Portafolio</a>
                        </li>
                        <li>
                            <a href="#proceso">Proceso</a>
                        </li>
                    </ul>
                </div>

                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Contacto</p>
                    <ul className="mt-3 space-y-2 text-sm text-white/75">
                        <li>
                            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                        </li>
                        <li>
                            <a href={whatsappUrl} target="_blank" rel="noreferrer">
                                {whatsappDisplay}
                            </a>
                        </li>
                    </ul>
                </div>

                <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-white/50">Redes</p>
                    <div className="mt-3 flex items-center gap-2">
                        <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2.5" aria-label="LinkedIn">
                            <Linkedin className="h-4 w-4" />
                        </a>
                        <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2.5" aria-label="Instagram">
                            <Instagram className="h-4 w-4" />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 p-2.5" aria-label="GitHub">
                            <Github className="h-4 w-4" />
                        </a>
                    </div>
                </div>
            </div>

            <div className="atlas-container mt-10 border-t border-white/10 pt-5 text-sm text-white/58">
                © {new Date().getFullYear()} Atlas IA · Hecho con ❤ en Chile
            </div>
        </footer>
    );
}
