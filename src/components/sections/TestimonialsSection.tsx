import { Quote } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The environment is truly nurturing. Our child has developed not just academically, but as a confident and compassionate individual.",
      name: "Ramesh Joshi",
      role: "Parent"
    },
    {
      quote: "Deeksha Montessori blends modern education with our rich Himalayan values perfectly. The teachers are incredibly dedicated.",
      name: "Sunita Bisht",
      role: "Parent"
    },
    {
      quote: "I love the open campus and the way learning is made fun every day. It's truly a second home.",
      name: "Aarav P.",
      role: "Alumni"
    }
  ];

  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-black/20 border-y border-white/5">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground drop-shadow-md">
            Voices of <span className="italic font-thin text-white/80">Our Community</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Hear from the parents and students who make Deeksha Montessori a special place to learn and grow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div 
              key={idx}
              className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all duration-300 flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-white/10" />
              <p className="text-white/80 text-lg italic leading-relaxed mb-8 relative z-10">
                "{testimonial.quote}"
              </p>
              <div>
                <p className="text-white font-medium">{testimonial.name}</p>
                <p className="text-white/50 text-sm">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
