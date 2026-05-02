import { Link } from "wouter";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-foreground text-background pt-24 pb-12 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12 mb-20">
          <div className="md:col-span-4">
            <Link href="/" className="block mb-8">
              <span className="font-serif font-bold text-3xl tracking-tighter text-background hover:text-primary transition-colors">
                Leaders in Lipstick
              </span>
            </Link>
            <p className="text-background/60 text-base leading-relaxed mb-8 max-w-sm font-light">
              A bold, unapologetic collective for high-achieving women executives and founders who are done shrinking themselves.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-background/60 hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-xs uppercase tracking-widest text-background/40 mb-8">Explore</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/about" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Our Story</Link>
              </li>
              <li>
                <Link href="/programs" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Programs</Link>
              </li>
              <li>
                <Link href="/events" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Summits & Events</Link>
              </li>
              <li>
                <Link href="/success-stories" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Success Stories</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-bold text-xs uppercase tracking-widest text-background/40 mb-8">Solutions</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/corporate-solutions" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Corporate Training</Link>
              </li>
              <li>
                <Link href="/community" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Membership</Link>
              </li>
              <li>
                <Link href="/resources" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Insights & Resources</Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/80 hover:text-primary transition-colors text-sm font-medium">Partner With Us</Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-bold text-xs uppercase tracking-widest text-background/40 mb-8">The Boardroom Brief</h4>
            <p className="text-background/60 text-sm mb-6 font-light leading-relaxed max-w-sm">
              Subscribe for exclusive executive insights and early access to global summits.
            </p>
            <form className="flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-transparent border-b border-background/20 px-0 py-3 text-base text-background placeholder:text-background/30 focus:outline-none focus:border-primary w-full transition-colors"
              />
              <Button className="w-full md:w-auto self-start rounded-none bg-primary hover:bg-white hover:text-foreground text-white mt-2 px-8 h-12">
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-background/40 text-xs tracking-wider uppercase">
            &copy; {new Date().getFullYear()} Leaders in Lipstick. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="text-background/40 hover:text-primary transition-colors text-xs tracking-wider uppercase">Privacy</Link>
            <Link href="/terms" className="text-background/40 hover:text-primary transition-colors text-xs tracking-wider uppercase">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
