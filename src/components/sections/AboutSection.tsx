import { ArrowRight } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 overflow-hidden selection:bg-fuchsia-500/30">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-fuchsia-600/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: Content */}
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground drop-shadow-md">
              About <span className="text-white/80 italic font-thin">Deeksha Montessori</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Nestled in the breathtaking serenity of Bagwalipokher, Almora, our school is dedicated to nurturing young minds with a perfect blend of modern education and rich Himalayan heritage. We believe in holistic growth, cultivating both intellect and character.
            </p>
            <button className="group flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white font-medium hover:bg-white/10 hover:border-white/20 transition-all duration-300">
              Learn More
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Visual Element */}
          <div className="relative group">
            {/* Visual Aura */}
            <div className="absolute inset-0 bg-white/5 blur-2xl rounded-3xl transition-all duration-700 group-hover:bg-fuchsia-500/10 group-hover:blur-3xl" />
            
            {/* Glassmorphic Container/Placeholder */}
            <div className="relative aspect-[4/3] rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden flex items-center justify-center shadow-2xl shadow-black/50">
              {/* Optional: We can replace this with an actual image later */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
              <p className="text-white/20 font-thin italic text-2xl tracking-widest uppercase">Campus Vision</p>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
