import { Toaster } from "react-hot-toast";

import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { CtaSection } from "./CtaSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { PricingSection } from "./PricingSection";
import { ProcessSection } from "./ProcessSection";
import { ServicesSection } from "./ServicesSection";
import { StackSection } from "./StackSection";
import { StatsSection } from "./StatsSection";
import { TestimonialsSection } from "./TestimonialsSection";

export function PageSections() {
    return (
        <div className="overflow-x-clip bg-[#0a0a0b] text-white">
            <Navbar />

            <main>
                <Hero />
                <StatsSection />
                <ServicesSection />
                <PortfolioSection />
                <ProcessSection />
                <StackSection />
                <AboutSection />
                <TestimonialsSection />
                <PricingSection />
                <FaqSection />
                <CtaSection />
                <ContactSection />
            </main>

            <Footer />

            <Toaster
                position="top-right"
                toastOptions={{
                    style: {
                        background: "#111114",
                        color: "#fff",
                        border: "1px solid #ffffff14",
                    },
                }}
            />
        </div>
    );
}
