import AnnouncementBar from "@/components/AnnouncementBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import FundingPartner from "@/components/FundingPartner";
import BenefitStrip from "@/components/BenefitStrip";
import ImpactSection from "@/components/ImpactSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import Testimonial from "@/components/Testimonial";
import TrustLogos from "@/components/TrustLogos";
import AcknowledgementFooter from "@/components/AcknowledgementFooter";
import SiteFooter from "@/components/SiteFooter";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <FundingPartner />
        <BenefitStrip />
        <ImpactSection />
        <SustainabilitySection />
        <Testimonial />
        <TrustLogos />
      </main>
      <AcknowledgementFooter />
      <SiteFooter />
    </>
  );
}
