import { HeroSection } from "@/components/home/HeroSection";
import { ImpactCounters } from "@/components/home/ImpactCounters";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FocusAreasPreview } from "@/components/home/FocusAreasPreview";
import { ProgramsPreview } from "@/components/home/ProgramsPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ImpactCounters />
      <AboutPreview />
      <FocusAreasPreview />
      <ProgramsPreview />
    </>
  );
}
