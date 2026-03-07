import { BrandLogo } from "@/app/components/site/BrandLogo";
import {
    brand,
    contactEmail,
    navItems,
    services,
    whatsappDisplay,
    whatsappUrl,
} from "@/app/components/site/site-data";

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="px-4 pb-8 pt-3 sm:px-6 sm:pb-14 sm:pt-4">
            <div className="mx-auto max-w-7xl">
                <div className="atlas-panel rounded-[32px] px-5 py-6 sm:rounded-[40px] sm:px-10 sm:py-10 lg:px-12 lg:py-12">
                    <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr]">
                        <div>
                            <a href="#inicio" className="inline-flex">
                                <BrandLogo mode="footer" />
                            </a>

                            <p className="mt-3 font-display text-[1.12rem] font-medium tracking-[-0.03em] text-white sm:mt-4 sm:text-[1.35rem]">
                                <span className="atlas-gradient-text">{brand.footerMotto}</span>
                            </p>

                            <p className="mt-5 max-w-md text-[0.95rem] leading-6 text-slate-400 sm:mt-6 sm:text-base sm:leading-7">
                                {brand.footerDescription}
                            </p>

                            <span className="atlas-brand-badge mt-5 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-slate-100 sm:mt-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.22em]">
                                <span className="atlas-brand-dot h-2 w-2 rounded-full" />
                                Atlas IA · Disponible para proyectos
                            </span>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                Links rápidos
                            </p>
                            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
                                {navItems.map((item) => (
                                    <a key={item.href} href={item.href} className="transition hover:text-white">
                                        {item.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                Servicios
                            </p>
                            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
                                {services.map((service) => (
                                    <span key={service.title}>{service.title}</span>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">
                                Contacto
                            </p>
                            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-300">
                                <a href={`mailto:${contactEmail}`} className="transition hover:text-white">
                                    {contactEmail}
                                </a>
                                <a href={whatsappUrl} target="_blank" rel="noreferrer" className="transition hover:text-white">
                                    {whatsappDisplay}
                                </a>
                                <span>Chile</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5 text-sm text-slate-500 sm:mt-10 sm:flex-row sm:items-center sm:justify-between sm:pt-6">
                        <p>© {year} Atlas IA. Todos los derechos reservados.</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-slate-400">
                                Software
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-slate-400">
                                Web
                            </span>
                            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs uppercase tracking-[0.22em] text-slate-400">
                                IA
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}