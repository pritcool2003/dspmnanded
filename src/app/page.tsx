import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { InitiativesSection } from "@/components/InitiativesSection";
import { ImpactSection } from "@/components/ImpactSection";
import { ComplianceSection } from "@/components/ComplianceSection";
import { GallerySection } from "@/components/GallerySection";
import { SupportContactSection } from "@/components/SupportContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <InitiativesSection />
      <ImpactSection />
      <ComplianceSection />
      <GallerySection />
      <SupportContactSection />
    </>
  );
}
