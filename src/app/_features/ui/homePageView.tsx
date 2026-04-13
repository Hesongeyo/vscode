import HeroSection from "./HeroSection";
import IncidentSection from "./IncidentSection";
import FrequentServicesSection from "./FrequentServicesSection";
import NoticesSection from "./NoticesSection";
import CongestionSection from "./CongestionSection";
import CctvSection from "./CctvSection";
import SiteFooter from "@/shared/components/SiteFooter";
import FloatingMenu from "./FloatingMenu";

export default function HomePageView() {
  return (
    <main className="flex flex-col items-center min-h-screen bg-white">
      <HeroSection />
      <section className="flex flex-col items-center w-full shrink-0">
        <div className="flex flex-col items-start w-full">
          <div className="bg-white flex flex-col items-start w-full">
            <div className="flex flex-col items-center overflow-hidden pb-[64px] pt-[80px] w-full">
              <div className="flex gap-[40px] items-center w-full max-w-[1440px] mx-auto px-6">
                <IncidentSection />
                <FrequentServicesSection />
              </div>
            </div>
          </div>
        </div>
      </section>
      <NoticesSection />
      <CongestionSection />
      <CctvSection />
      <SiteFooter />
      <FloatingMenu />
    </main>
  );
}
