import { Mail, MapPin, Phone } from "lucide-react";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function Footer() {
  return (
    <footer className="relative pt-24 pb-12 border-t border-white/10 bg-black/40">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand & Overview */}
          <div className="space-y-6 lg:col-span-1">
            <div className="flex items-center gap-2 group cursor-pointer w-fit">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20 group-hover:bg-fuchsia-500/20 group-hover:border-fuchsia-400/50 transition-all shadow-[0_0_10px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_20px_rgba(217,70,239,0.5)]">
                <InstagramIcon className="h-5 w-5 text-white group-hover:text-fuchsia-300 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)] transition-colors" />
              </a>
              <span className="text-xl font-semibold tracking-tight text-white drop-shadow-md">
                Deeksha Montessori
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Empowering young minds with holistic education in the serene lap of the Himalayas. Roots in tradition, vision for the future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Academics', 'Admissions', 'Gallery'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-white/60 hover:text-white transition-colors text-sm">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-6">Connect</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-white/40" />
                <span>deekshamontessori1@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-white/40" />
                <span>+91 7906955915</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-white/40 mt-1" />
                <span className="leading-relaxed">
                  Bagwalipokher, Almora,<br />
                  Uttarakhand, India
                </span>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>© 2026 Deeksha Montessori School. All rights reserved.</p>
          <p>Designed with ❤️</p>
        </div>
      </div>
    </footer>
  );
}
