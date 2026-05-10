import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { AboutArtist } from "@/components/sections/AboutArtist";
import { FeaturedArtwork } from "@/components/sections/FeaturedArtwork";
import { HeroSection } from "@/components/sections/HeroSection";
import { LessonsWorkshopsCta } from "@/components/sections/LessonsWorkshopsCta";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturedArtwork />
        {/* <AboutArtist /> */}
        <ServicesSection />
        <LessonsWorkshopsCta />
        <TestimonialsSection />
      </main>
      <SiteFooter />
    </>
  );
}
