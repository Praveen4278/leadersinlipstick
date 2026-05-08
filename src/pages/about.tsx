import { Layout } from "@/components/layout/Layout";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Target, Globe, Award, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <section className="pt-40 pb-32 md:pt-56 md:pb-40 bg-card relative overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 text-center max-w-5xl relative z-10">
          <ScrollReveal>
            <span className="text-primary uppercase tracking-widest text-sm font-bold mb-6 block">Our Story</span>
          </ScrollReveal>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-[1.1]">
            <RevealText text="Redefining What" />
            <br />
            <RevealText text="Power Looks Like." delay={0.2} className="text-primary italic" />
          </h1>
          <ScrollReveal delay={0.4}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl mx-auto">
              We are a collective of visionaries, operators, and disruptors. We believe that when women lead authentically, industries transform.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <ScrollReveal className="relative group">
              <div className="absolute -inset-4 border border-primary/20 -translate-x-4 -translate-y-4 transition-transform duration-700 ease-out group-hover:-translate-x-6 group-hover:-translate-y-6" />
              <div className="relative overflow-hidden">
                <img src="https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?q=80&w=2938&auto=format&fit=crop" alt="Diverse women leaders" className="w-full h-auto object-cover relative z-10 grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105" />
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal delay={0.2}>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">The Promise</h2>
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-light">
                  <p>
                    Our highly experiential interventions result in quantifiable changes that give the best ROI for the organization.
                  </p>
                  <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-10 border-t border-border/30">
                    <div>
                      <Target className="w-8 h-8 text-primary mb-6" />
                      <h3 className="font-serif font-bold text-2xl mb-3 text-foreground">Mission</h3>
                      <p className="text-base">To deliver end-to-end Learning & Development solutions with a direct and holistic impact on business results.</p>
                    </div>
                    <div>
                      <Globe className="w-8 h-8 text-primary mb-6" />
                      <h3 className="font-serif font-bold text-2xl mb-3 text-foreground">Vision</h3>
                      <p className="text-base">To be the catalyst, leveraging individual and collective potential, opening up to limitless possibilities.</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-32 bg-card border-y border-border/30 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <ScrollReveal>
              <span className="text-primary uppercase tracking-widest text-sm font-bold mb-6 block">The Founder</span>
              <h2 className="font-serif text-4xl md:text-6xl font-bold mb-6">Siji Varghese</h2>
              <div className="flex flex-wrap gap-2 mb-8">
                {["Behavioral change & ROI consultant", "Global professional speaker", "TEDx speaker", "UN Karmaveer chakra awardee"].map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif text-foreground/80 italic mb-8 leading-relaxed border-l-4 border-primary pl-6">
                "Why Fit in when you are born to Stand-out"
              </p>
              <div className="space-y-4 text-muted-foreground font-light mb-10 text-base md:text-lg leading-relaxed">
                <p>
                  Siji Varghese is the visionary behind Leaders in Lipstick®, a movement dedicated to celebrating and accelerating women leaders. 
                </p>
                <p>
                  With her unique 5D Framework—Diagnose, Dream, Design, Deliver, Deploy—she delivers end-to-end solutions in the Learning & Development space that have a direct, holistic impact on business results, team performance, and individual efficacy.
                </p>
                <p>
                  A recipient of the UN Karmaveer Chakra Award, Siji acts as a catalyst for leveraging individual and collective potential, opening up limitless possibilities for organizations and individuals alike.
                </p>
              </div>
              <Button size="lg" className="rounded-none bg-primary hover:bg-secondary hover:text-foreground text-white h-14 px-10 text-base" asChild>
                <Link href="/contact">Book for Speaking</Link>
              </Button>
            </ScrollReveal>

            <ScrollReveal delay={0.2} className="order-first md:order-last relative group">
              <div className="absolute inset-0 bg-primary/10 translate-x-4 translate-y-4 transition-transform duration-700 ease-out group-hover:translate-x-6 group-hover:translate-y-6" />
              <img src="/founder.png" alt="Siji Varghese" className="w-full h-[700px] object-cover grayscale group-hover:grayscale-0 transition-all duration-700 relative z-10" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Media & Partners */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <ScrollReveal>
            <span className="text-muted-foreground uppercase tracking-widest text-sm font-bold mb-16 block">Recognized By</span>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-40 hover:opacity-100 transition-opacity duration-700">
              <div className="text-3xl font-serif font-bold tracking-widest transition-transform hover:scale-105 duration-300">FORBES</div>
              <div className="text-3xl font-serif font-bold tracking-widest transition-transform hover:scale-105 duration-300">WSJ</div>
              <div className="text-3xl font-serif font-bold tracking-widest transition-transform hover:scale-105 duration-300">BLOOMBERG</div>
              <div className="text-3xl font-serif font-bold tracking-widest transition-transform hover:scale-105 duration-300">FAST COMPANY</div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
