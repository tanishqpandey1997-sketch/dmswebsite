import { BookOpen, Leaf, ShieldCheck, Users } from "lucide-react";

export function WhyChooseUsSection() {
  const features = [
    {
      icon: <BookOpen className="h-8 w-8 text-fuchsia-300 drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]" strokeWidth={1.5} />,
      title: "Holistic Academics",
      description: "A curriculum designed to challenge boundaries and foster critical thinking."
    },
    {
      icon: <Leaf className="h-8 w-8 text-fuchsia-300 drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]" strokeWidth={1.5} />,
      title: "Himalayan Heritage",
      description: "Rooted in nature, offering a peaceful and focused learning environment."
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-fuchsia-300 drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]" strokeWidth={1.5} />,
      title: "Safe Campus",
      description: "Top-tier security and a nurturing community for complete peace of mind."
    },
    {
      icon: <Users className="h-8 w-8 text-fuchsia-300 drop-shadow-[0_0_15px_rgba(217,70,239,0.8)]" strokeWidth={1.5} />,
      title: "Expert Faculty",
      description: "Passionate educators dedicated to unleashing every student's potential."
    }
  ];

  return (
    <section id="why-choose-us" className="relative py-24 md:py-32 overflow-hidden selection:bg-fuchsia-500/30 border-y border-white/5 bg-black/20">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground drop-shadow-md">
            Why <span className="italic font-thin text-white/80">Choose Us</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Experience an educational philosophy built around your child’s emotional, physical, and intellectual well-being.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="group flex flex-col items-center text-center md:items-start md:text-left p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 hover:border-fuchsia-500/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl relative overflow-hidden"
            >
              {/* Subtle background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative p-5 rounded-full bg-white/10 border border-white/10 mb-6 group-hover:scale-110 group-hover:bg-fuchsia-500/20 transition-all duration-500 mix-blend-screen overflow-hidden">
                <div className="absolute inset-0 bg-fuchsia-500/30 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative z-10">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-medium text-white mb-3 relative z-10">
                {feature.title}
              </h3>
              <p className="text-white/60 leading-relaxed text-sm relative z-10">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
