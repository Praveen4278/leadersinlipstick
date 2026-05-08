import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter, HelpCircle, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="w-full font-sans selection:bg-secondary/30">
      {/* Top ROI Section */}
      <div className="relative bg-[hsl(var(--footer-cta-bg))] text-white py-24 md:py-32 overflow-hidden grain-texture vignette">
        {/* Background Texture Overlay */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(139,16,38,0.4)_0%,transparent_100%)] bg-[#ff5757]" />
        
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Left side: ROI Content */}
            <div className="space-y-12">
              <h2 className="font-serif text-5xl md:text-7xl font-medium tracking-tight leading-[1.1] max-w-2xl text-[#ffffff]">
                The ROI of Investing in Women.
              </h2>
              <p className="text-white/80 text-xl md:text-2xl font-light max-w-xl leading-relaxed">
                A glimpse of the global powerhouses you could meet in our elite network of women leaders.
              </p>
              
              <div className="space-y-8 pt-6">
                <div className="flex gap-6 items-start group">
                  <div className="footer-icon-circle shrink-0 mt-1">
                    <HelpCircle className="w-4 h-4 text-white/60 group-hover:text-secondary" />
                  </div>
                  <p className="text-white/80 text-lg md:text-xl leading-snug font-light max-w-lg">
                    Companies with female executive leadership are 21% more likely to have average profitability.
                  </p>
                </div>
                <div className="flex gap-6 items-start group">
                  <div className="footer-icon-circle shrink-0 mt-1">
                    <Zap className="w-4 h-4 text-white/60 group-hover:text-secondary" />
                  </div>
                  <p className="text-white/80 text-lg md:text-xl leading-snug font-light max-w-lg">
                    Organizations with gender balanced cultures achieve 41% higher return on equity.
                  </p>
                </div>
                <div className="flex gap-6 items-start group">
                  <div className="footer-icon-circle shrink-0 mt-1">
                    <ShieldCheck className="w-4 h-4 text-white/60 group-hover:text-secondary" />
                  </div>
                  <p className="text-white/80 text-lg md:text-xl leading-snug font-light max-w-lg">
                    Our corporate partners see a 40% increase in market share for female-driven initiatives.
                  </p>
                </div>
              </div>
            </div>

            {/* Right side: CTA Card */}
            <div className="bg-[#4A0013] border border-white/5 relative overflow-hidden shadow-2xl flex flex-col min-h-[500px]">
              <div className="p-12 md:p-16 space-y-12 flex-grow flex flex-col items-center justify-center text-center">
                <h3 className="font-serif text-4xl md:text-5xl font-medium leading-tight text-white">
                  Ready to join forces?
                </h3>
                <p className="text-white/80 text-lg md:text-xl leading-relaxed font-light max-w-md">
                  Let's redefine business archetypes. Level up your circle and expand your influence.
                </p>
                <div className="pt-6">
                  <Button className="bg-[#D6B38A] hover:bg-[#C7A46C] text-[#2A0008] font-bold px-16 py-8 text-lg rounded-none transition-all duration-500 hover:tracking-widest uppercase shadow-2xl">
                    Apply for Membership
                  </Button>
                </div>
              </div>
              
              {/* Card Bottom White Tile Section */}
              <div className="h-44 w-full relative bg-[#E6E2DF] overflow-hidden">
                {/* Marble/Stone texture overlay */}
                <div 
                  className="absolute inset-0 opacity-60 mix-blend-multiply" 
                  style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/white-sand.png')" }} 
                />
                {/* Subtle depth gradient */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 to-transparent pointer-events-none" />
                {/* Soft glow at the top edge of the tile */}
                <div className="absolute top-0 left-0 w-full h-px bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className="bg-[#37010d] text-white pt-24 pb-12 border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
            {/* Social Icons Column */}
            <div className="lg:col-span-2 flex flex-row lg:flex-row gap-6">
              <a href="#" className="text-white/60 hover:text-secondary transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-secondary transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-secondary transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-white/60 hover:text-secondary transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
            </div>

            {/* Links Column 1 */}
            <div className="lg:col-span-2">
              <ul className="space-y-4">
                <li><Link href="/about" className="footer-link-active">Our Story</Link></li>
                <li><Link href="/programs" className="footer-link-active">Programs</Link></li>
                <li><Link href="/contact" className="footer-link-active">Join the Partners</Link></li>
                <li><Link href="/success-stories" className="footer-link-active">Success Stories</Link></li>
              </ul>
            </div>

            {/* Links Column 2 */}
            <div className="lg:col-span-3">
              <ul className="space-y-4">
                <li><Link href="/about" className="footer-link-active">Commitment</Link></li>
                <li><Link href="/community" className="footer-link-active">Community</Link></li>
                <li><Link href="/community" className="footer-link-active">Apply for Membership</Link></li>
                <li><Link href="/contact" className="footer-link-active">Partner With Us</Link></li>
              </ul>
            </div>

            {/* Newsletter Column */}
            <div className="lg:col-span-5">
              <div className="max-w-md ml-auto space-y-8">
                <p className="text-white/60 text-sm md:text-base leading-relaxed font-light">
                  Exclusive access to executive insights, global summits and shared boardroom resources.
                </p>
                <form className="flex w-full group">
                  <input 
                    type="email" 
                    placeholder="Name/Email" 
                    className="flex-1 bg-[#F4E7DF] text-[#2A0008] px-6 py-4 focus:outline-none placeholder:text-[#2A0008]/40 font-medium"
                  />
                  <Button className="bg-[#D6B38A] hover:bg-[#C7A46C] text-[#2A0008] rounded-none px-10 py-4 h-auto font-bold transition-all uppercase tracking-widest text-xs">
                    Subscribe
                  </Button>
                </form>
                <div className="flex gap-8 pt-2">
                  <Link href="/privacy" className="text-white/40 hover:text-white transition-colors text-xs border-b border-white/10 hover:border-white pb-0.5 font-light">Privacy Policy</Link>
                  <Link href="/terms" className="text-white/40 hover:text-white transition-colors text-xs border-b border-white/10 hover:border-white pb-0.5 font-light">Terms of Service</Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/5">
            <p className="text-white/20 text-xs tracking-widest uppercase font-light">
              &copy; {new Date().getFullYear()} Leaders in Lipstick - All rights reserved.
            </p>
            <div className="flex items-center gap-8">
              <Link href="/privacy" className="text-white/20 hover:text-white transition-colors text-xs uppercase tracking-widest font-light">Privacy Policy</Link>
              <span className="text-white/10 text-xs">-</span>
              <Link href="/terms" className="text-white/20 hover:text-white transition-colors text-xs uppercase tracking-widest font-light">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
