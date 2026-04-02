import { Mail, User } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden selection:bg-fuchsia-500/30 border-y border-white/5 bg-black/20">
      
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[600px] h-[600px] bg-fuchsia-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 relative z-10 flex flex-col items-center">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-fuchsia-300 drop-shadow-[0_0_10px_rgba(217,70,239,0.5)] mb-4">
            Contact Us
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-foreground drop-shadow-md">
            Let’s Get <span className="italic font-thin text-white/80">In Touch</span>.
          </h2>
          <p className="text-muted-foreground text-lg">
            Have questions about admissions or our curriculum? Reach out to us or drop an email at{' '}
            <a href="mailto:deekshamontessori1@gmail.com" className="text-fuchsia-300 hover:text-fuchsia-200 transition-colors underline decoration-fuchsia-500/30 underline-offset-4">
              deekshamontessori1@gmail.com
            </a>
          </p>
        </div>

        {/* Form Container */}
        <form className="w-full max-w-2xl p-8 md:p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl relative overflow-hidden group">
          
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-600/5 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="w-full relative z-10">
              <label htmlFor="name" className="text-white/80 font-medium text-sm mb-2 block">Full Name</label>
              <div className="relative flex items-center h-12 w-full border border-white/10 bg-black/40 rounded-full focus-within:border-fuchsia-400/50 focus-within:ring-1 focus-within:ring-fuchsia-400/50 transition-all overflow-hidden group/input">
                <div className="pl-4 pr-3 text-white/40 group-focus-within/input:text-fuchsia-300 transition-colors">
                  <User size={18} />
                </div>
                <input 
                  type="text" 
                  id="name"
                  className="h-full w-full bg-transparent outline-none text-white placeholder:text-white/30 text-sm" 
                  placeholder="Enter your full name" 
                  required 
                />
              </div>
            </div>

            <div className="w-full relative z-10">
              <label htmlFor="email" className="text-white/80 font-medium text-sm mb-2 block">Email Address</label>
              <div className="relative flex items-center h-12 w-full border border-white/10 bg-black/40 rounded-full focus-within:border-fuchsia-400/50 focus-within:ring-1 focus-within:ring-fuchsia-400/50 transition-all overflow-hidden group/input">
                <div className="pl-4 pr-3 text-white/40 group-focus-within/input:text-fuchsia-300 transition-colors">
                  <Mail size={18} />
                </div>
                <input 
                  type="email" 
                  id="email"
                  className="h-full w-full bg-transparent outline-none text-white placeholder:text-white/30 text-sm" 
                  placeholder="Enter your email address" 
                  required 
                />
              </div>
            </div>
          </div>

          <div className="w-full mb-8 relative z-10">
            <label htmlFor="message" className="text-white/80 font-medium text-sm mb-2 block">Message</label>
            <textarea 
              id="message"
              rows={5} 
              className="w-full p-4 bg-black/40 border border-white/10 rounded-2xl resize-none outline-none text-white placeholder:text-white/30 text-sm focus:border-fuchsia-400/50 focus:ring-1 focus:ring-fuchsia-400/50 transition-all" 
              placeholder="How can we help you?" 
              required
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className="w-full relative z-10 flex items-center justify-center gap-2 py-4 rounded-full bg-white text-black font-semibold text-sm hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]"
          >
            Send Message
          </button>
        </form>

      </div>
    </section>
  );
}
