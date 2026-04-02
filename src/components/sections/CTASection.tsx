export function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden selection:bg-fuchsia-500/30">
      
      {/* Decorative center glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-fuchsia-600/20 blur-[120px] rounded-[100%] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto p-12 md:p-16 rounded-[2.5rem] bg-white/5 backdrop-blur-xl border border-white/10 text-center shadow-2xl relative overflow-hidden group">
          
          {/* Subtle border highlight on hover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-fuchsia-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <h2 className="text-5xl md:text-6xl font-semibold tracking-tight text-white mb-6">
            Admissions <span className="italic font-thin">Open 2026</span>
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-2xl mx-auto">
            Secure your child's future at Deeksha Montessori School. Join a community dedicated to excellence, holistic growth, and Himalayan heritage.
          </p>
          
          <button className="px-10 py-4 rounded-full bg-white text-black font-semibold text-lg hover:scale-105 transition-transform duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_50px_rgba(255,255,255,0.6)]">
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
}
