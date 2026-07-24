import Navbar from "@/react-app/components/Navbar";
import HeroSection from "@/react-app/components/HeroSection";
import AboutSection from "@/react-app/components/AboutSection";
import ServicesSection from "@/react-app/components/ServicesSection";
import WhyChooseUsSection from "@/react-app/components/WhyChooseUsSection";
import ProcessSection from "@/react-app/components/ProcessSection";

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <ProcessSection />
      </main>
    </div>
  );
}
