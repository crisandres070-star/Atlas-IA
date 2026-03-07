import { AboutSection } from "@/app/components/site/AboutSection";
import { ContactSection } from "@/app/components/site/ContactSection";
import { CtaSection } from "@/app/components/site/CtaSection";
import { Footer } from "@/app/components/site/Footer";
import { Hero } from "@/app/components/site/Hero";
import { Navbar } from "@/app/components/site/Navbar";
import { PortfolioSection } from "@/app/components/site/PortfolioSection";
import { ProcessSection } from "@/app/components/site/ProcessSection";
import { ServicesSection } from "@/app/components/site/ServicesSection";

export function PageSections() {
    return (
        <div className="atlas-shell overflow-x-clip">
            <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
                <div className="absolute inset-x-0 top-0 h-[40rem] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.08),transparent_42%)]" />
                <div className="absolute left-[-8rem] top-[-6rem] h-[24rem] w-[24rem] rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-cyan-rgb) / 0.14)" }} />
                <div className="absolute right-[-6rem] top-[12rem] h-[22rem] w-[22rem] rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-blue-rgb) / 0.12)" }} />
                <div className="absolute bottom-[-10rem] left-1/3 h-[28rem] w-[28rem] rounded-full blur-3xl" style={{ background: "rgb(var(--atlas-brand-violet-rgb) / 0.14)" }} />
                <div className="absolute left-1/2 top-20 h-64 w-px -translate-x-1/2 opacity-60" style={{ background: "linear-gradient(180deg, rgb(var(--atlas-brand-cyan-rgb) / 0.6), rgb(var(--atlas-brand-blue-rgb) / 0.12), transparent)" }} />
            </div>

            <Navbar />

            <main className="relative z-10">
                <Hero />
                <ServicesSection />
                <PortfolioSection />
                <ProcessSection />
                <AboutSection />
                <CtaSection />
                <ContactSection />
            </main>

            <Footer />
        </div>
    );
}