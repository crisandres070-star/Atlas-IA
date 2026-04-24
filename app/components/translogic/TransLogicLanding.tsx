import { FleetBento } from "@/app/components/translogic/FleetBento";
import { HeroSection } from "@/app/components/translogic/HeroSection";
import { QuoteForm } from "@/app/components/translogic/QuoteForm";
import { TLFooter } from "@/app/components/translogic/TLFooter";
import { TLNavbar } from "@/app/components/translogic/TLNavbar";
import { TrackingDashboard } from "@/app/components/translogic/TrackingDashboard";

export function TransLogicLanding() {
    return (
        <div className="overflow-x-clip bg-[#020617] text-white">
            <TLNavbar />
            <main>
                <HeroSection />
                <TrackingDashboard />
                <FleetBento />
                <QuoteForm />
            </main>
            <TLFooter />
        </div>
    );
}
