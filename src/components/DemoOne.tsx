import { GLSLHills } from "@/components/ui/glsl-hills";
import { AboutSection } from "./sections/AboutSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";
import { AcademicsSection } from "./sections/AcademicsSection";
import { CampusExperienceSection } from "./sections/CampusExperienceSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { ContactSection } from "./sections/ContactSection";
import { CTASection } from "./sections/CTASection";
import { Footer } from "./sections/Footer";

export default function DemoOne() {
  return (
    <div className="relative flex flex-col min-h-screen w-full bg-background overflow-x-hidden">
      
      {/* Hero Section (vh-screen) */}
      <section className="relative flex h-[100svh] min-h-[600px] w-full flex-col items-center justify-center overflow-hidden">
        <GLSLHills />
        
        {/* Header with Logo */}
        <div className="absolute top-0 left-0 right-0 z-20 flex justify-center p-6 md:p-10 pointer-events-none">
          <div className="relative flex items-center justify-center group pointer-events-auto cursor-pointer">
            <div className="absolute inset-0 bg-fuchsia-600/20 blur-[50px] rounded-full transition-all duration-700 group-hover:bg-fuchsia-500/40 group-hover:blur-[60px]" />
            <div className="relative h-32 w-32 md:h-44 md:w-44 rounded-full overflow-hidden flex items-center justify-center">
              <img 
                src="/dms1.svg" 
                alt="Deeksha Montessori School Logo" 
                className="h-full w-full object-cover object-center scale-[1.1] group-hover:scale-[1.15] transition-transform duration-700 ease-out drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
                style={{
                  filter: 'invert(1) hue-rotate(180deg) brightness(1.3) contrast(1.2)',
                  mixBlendMode: 'plus-lighter'
                }}
              />
            </div>
          </div>
        </div>

        <div className="space-y-6 pointer-events-none z-10 text-center absolute px-4 mt-28 md:mt-32">
          <h1 className="font-semibold text-5xl md:text-7xl tracking-tighter text-foreground drop-shadow-lg">
            <span className="italic font-thin text-4xl md:text-6xl block mb-4 opacity-80">
              Education in the Lap of Himalayas
            </span>
            Deeksha Montessori School
          </h1>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Nestled in the serene town of Bagwalipokher, Almora, we provide a 
            holistic learning environment that blends traditional values with 
            modern excellence.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-8 pointer-events-auto">
            <button className="px-6 py-2 bg-white text-black rounded-full font-medium shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-105 transition-transform">
              Explore Admissions
            </button>
            <button className="px-6 py-2 bg-transparent text-white rounded-full font-medium hover:bg-white/10 transition-colors border border-white/20 backdrop-blur-md">
              Our Heritage
            </button>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none px-4 animate-bounce">
          <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
        </div>
      </section>

      {/* Page Content */}
      <main className="relative z-20 bg-background">
        <AboutSection />
        <WhyChooseUsSection />
        <AcademicsSection />
        <CampusExperienceSection />
        <TestimonialsSection />
        <ContactSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
