"use client";

import { Toaster } from "react-hot-toast";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { CustomCursor } from "./CustomCursor";
import { FaqSection } from "./FaqSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";
import { PortfolioSection } from "./PortfolioSection";
import { PricingSection } from "./PricingSection";
import { ProcessSection } from "./ProcessSection";
import { ScrollProgressBar } from "./ScrollProgressBar";
import { ServicesSection } from "./ServicesSection";
import { StackSection } from "./StackSection";
import { StatsBand } from "./StatsBand";
import { TestimonialsSection } from "./TestimonialsSection";

export function AtlasHomePage() {
    return (
        <>
            <div className="bg-glow" aria-hidden="true" />
            <ScrollProgressBar />
            <CustomCursor />
            <div className="relative z-[1]">
                <Navbar />
                <main>
                    <Hero />
                    <StatsBand />
                    <ServicesSection />
                    <PortfolioSection />
                    <ProcessSection />
                    <StackSection />
                    <AboutSection />
                    <TestimonialsSection />
                    <PricingSection />
                    <FaqSection />
                    <ContactSection />
                    <FinalCtaSection />
                </main>
                <Footer />
            </div>
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: "#121318",
                        color: "#ffffff",
                        border: "1px solid #ffffff18",
                    },
                }}
            />
        </>
    );
}
