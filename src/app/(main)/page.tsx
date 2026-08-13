import ContactSection from "@/components/sections/ContactSection";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";

export default function Home() {
  return (
    <main className="mt-16 px-6 lg:px-16 flex flex-col gap-8">
      <HeroSection />
      <FeaturedProjects />
      <ServicesSection />
      <ContactSection />
    </main>
  );
}

