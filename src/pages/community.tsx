import { Layout } from "@/components/layout/Layout";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { Button } from "@/components/ui/button";
import { Search, MapPin, Briefcase } from "lucide-react";

export default function Community() {
  return (
    <Layout>
      <section className="pt-40 pb-32 md:pt-48 md:pb-40 bg-card text-center relative overflow-hidden border-b border-border/30">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1542596594-649edbc13630?q=80&w=2787&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay grayscale"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
        <div className="container mx-auto px-4 md:px-6 max-w-5xl relative z-10">
          <ScrollReveal>
            <span className="text-primary uppercase tracking-widest text-sm font-bold mb-4 block">The Inner Circle</span>
          </ScrollReveal>
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8 leading-[1.1]">
            <RevealText text="Your Net Worth" />
            <br />
            <RevealText text="is Your Network." delay={0.2} />
          </h1>
          <ScrollReveal delay={0.4}>
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light mb-10 max-w-3xl mx-auto">
              Join 5,000+ elite women leaders across 40 countries. Share deals, board seats, strategy, and unapologetic ambition.
            </p>
            <Button size="lg" className="rounded-none bg-primary hover:bg-secondary hover:text-foreground text-white h-14 px-12 text-base">
              Apply for Membership
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Directory Preview</h2>
                <p className="text-lg md:text-xl text-muted-foreground font-light max-w-2xl">
                  A highly vetted global network of operators. Who you need to know is already here.
                </p>
              </div>
              <div className="flex gap-4 w-full md:w-auto">
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search industry or role..."
                    className="w-full bg-card border border-border/50 pl-12 pr-4 h-14 text-base focus:outline-none focus:border-primary transition-colors rounded-none"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Sarah Jenkins", role: "Chief Marketing Officer", company: "FinTech Global", loc: "New York", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800" },
              { name: "Elena Rostova", role: "Founder & CEO", company: "Aura Health", loc: "London", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800" },
              { name: "Michelle Chang", role: "VP of Engineering", company: "Nexus Systems", loc: "San Francisco", img: "https://images.unsplash.com/photo-1598550874175-4d0ef436c909?q=80&w=800" },
              { name: "Amira Patel", role: "Partner", company: "Venture Partners", loc: "Singapore", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=800" },
              { name: "Dr. Olivia Vance", role: "Chief Medical Officer", company: "BioGen", loc: "Boston", img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=800" },
              { name: "Priya Sharma", role: "Managing Director", company: "Global Consulting", loc: "Dubai", img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=800" },
            ].map((member, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group relative overflow-hidden bg-card border border-border/30 hover:border-primary/50 transition-all duration-500 cursor-pointer h-full">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  <div className="p-8 flex items-center gap-6 relative z-10">
                    <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-transparent group-hover:border-primary/20 transition-all duration-500">
                      <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                    </div>
                    <div>
                      <h3 className="font-bold font-serif text-2xl mb-2 group-hover:text-primary transition-colors">{member.name}</h3>
                      <div className="text-base text-muted-foreground flex items-center gap-2 mb-2 font-light">
                        <Briefcase className="w-4 h-4" /> {member.role}
                      </div>
                      <div className="text-xs text-primary/80 flex items-center gap-2 uppercase tracking-widest font-bold">
                        <MapPin className="w-4 h-4" /> {member.loc}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="mt-20 text-center">
              <Button variant="outline" className="rounded-none border-border/50 hover:bg-primary hover:text-white hover:border-primary h-14 px-10 text-base transition-all duration-500">
                View Full Directory (Members Only)
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
