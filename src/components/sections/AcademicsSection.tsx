import { ChevronRight } from "lucide-react";

export function AcademicsSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden selection:bg-fuchsia-500/30">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground drop-shadow-md mb-4">
              Explore Our <span className="italic font-thin text-white/80">Academics</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              A curriculum crafted for curiosity. We focus on building foundational skills while encouraging exploratory learning.
            </p>
          </div>
          <button className="text-white/80 hover:text-white flex items-center gap-2 group transition-colors">
            View full curriculum 
            <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pre-Primary Block */}
          <div className="group relative overflow-hidden rounded-3xl p-1 bg-gradient-to-b from-white/10 to-white/0 hover:from-fuchsia-500/20 transition-colors duration-500">
            <div className="h-full bg-background/80 backdrop-blur-xl rounded-[23px] p-8 md:p-12 border border-white/5 flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/70 mb-8">
                  Ages 3-5
                </div>
                <h3 className="text-3xl font-semibold text-white mb-4">Pre-Primary</h3>
                <p className="text-white/60 text-lg leading-relaxed max-w-md">
                  A nurturing introduction to learning through play, sensory activities, and social interaction. We cultivate curiosity in a safe, loving environment.
                </p>
              </div>
              <button className="mt-12 self-start flex items-center gap-2 text-white font-medium hover:text-fuchsia-300 transition-colors">
                Explore Program <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Primary Block */}
          <div className="group relative overflow-hidden rounded-3xl p-1 bg-gradient-to-b from-white/10 to-white/0 hover:from-blue-500/20 transition-colors duration-500">
            <div className="h-full bg-background/80 backdrop-blur-xl rounded-[23px] p-8 md:p-12 border border-white/5 flex flex-col justify-between min-h-[400px]">
              <div>
                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/70 mb-8">
                  Grades 1-5
                </div>
                <h3 className="text-3xl font-semibold text-white mb-4">Primary Education</h3>
                <p className="text-white/60 text-lg leading-relaxed max-w-md">
                  Building strong academic foundations in core subjects while integrating arts, science, and physical education to develop well-rounded individuals.
                </p>
              </div>
              <button className="mt-12 self-start flex items-center gap-2 text-white font-medium hover:text-blue-300 transition-colors">
                Explore Program <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
