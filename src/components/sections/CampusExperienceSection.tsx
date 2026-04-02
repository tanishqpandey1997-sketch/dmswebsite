export function CampusExperienceSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden selection:bg-fuchsia-500/30">
      {/* Immersive Deep Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-fuchsia-950/40 to-transparent pointer-events-none" />
      
      {/* Central Glowing Orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-fuchsia-600/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
      
      {/* Subtle Noise Texture Overlay (Optional, gives a premium analog feel) */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center flex flex-col items-center justify-center">
        
        <p className="text-fuchsia-300/80 uppercase tracking-[0.3em] text-sm font-semibold mb-6">
          The DMS Campus
        </p>
        
        <h2 className="text-5xl md:text-7xl font-semibold tracking-tighter text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] max-w-4xl mx-auto leading-tight">
          Learning <span className="italic font-thin text-white/90">beyond</span> classrooms.
        </h2>
        
        <p className="mt-8 text-xl text-white/60 max-w-2xl mx-auto font-light leading-relaxed">
          Step into a campus deeply integrated with nature. A space where architecture meets the Himalayas, designed specifically to inspire creativity and peace.
        </p>

      </div>
    </section>
  );
}
