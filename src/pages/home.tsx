import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Star, Users, Briefcase, TrendingUp } from "lucide-react";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { useRef, useEffect, useState } from "react";

// CountUp Component for Metrics
function CountUp({ end, suffix = "", duration = 2 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number;
    let animationFrame: number;

    const updateCount = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(Math.floor(easeProgress * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCount);
      }
    };
    
    animationFrame = requestAnimationFrame(updateCount);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background/60 z-10 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <video
            src="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover object-center grayscale opacity-80"
          />
        </div>

        <div className="container mx-auto px-4 md:px-6 relative z-20 pt-20">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="inline-block py-1 px-3 border border-primary/30 text-primary uppercase tracking-widest text-xs font-bold mb-6 bg-background/50 backdrop-blur-sm">
                For Women Who Lead
              </span>
            </motion.div>
            
            <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.05] mb-8">
              <RevealText text="Why Fit In " delay={0.2} className="inline-block" />
              <RevealText text="When You Are" delay={0.4} className="inline-block" />
              <br />
              <RevealText text="Born to " delay={0.6} className="inline-block" />
              <RevealText text="Stand-out." delay={0.8} className="inline-block text-primary italic" />
            </h1>
            
            <ScrollReveal delay={1.0}>
              <p className="text-lg md:text-xl text-foreground/80 leading-relaxed mb-12 max-w-2xl font-light">
                Leaders in Lipstick® celebrates women leaders. We deliver end-to-end Learning & Development solutions with a direct impact on business results and individual efficacy.
              </p>

              <div className="flex flex-col sm:flex-row gap-6">
                <Button size="lg" className="rounded-none h-14 px-8 text-base bg-primary hover:bg-primary/90 text-white" asChild>
                  <Link href="/community">Join the Community</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-none h-14 px-8 text-base border-foreground/20 hover:bg-foreground/5 bg-background/50 backdrop-blur-sm" asChild>
                  <Link href="/programs">Explore Programs</Link>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Manifesto Section */}
      <section className="py-32 bg-card border-y border-border/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <RevealText text="The ROI of" className="font-serif text-4xl md:text-5xl font-bold" />
              <RevealText text="Learning." className="font-serif text-4xl md:text-5xl font-bold text-primary italic mb-10" delay={0.2} />
              
              <ScrollReveal delay={0.4}>
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed font-light">
                  <p>
                    Our highly experiential interventions result in quantifiable changes that give the best ROI for the organization.
                  </p>
                  <p>
                    Using our 5D Framework—Diagnose, Dream, Design, Deliver, Deploy—we act as the catalyst for leveraging individual and collective potential, opening up to limitless possibilities.
                  </p>
                </div>
                <div className="mt-12 group">
                  <Button variant="link" className="text-primary hover:text-primary/80 p-0 h-auto font-bold uppercase tracking-widest text-sm flex items-center gap-2" asChild>
                    <Link href="/about">
                      Read Our Story 
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                    </Link>
                  </Button>
                </div>
              </ScrollReveal>
            </div>

            <ScrollReveal className="relative" delay={0.3}>
              <div className="absolute -inset-4 border border-primary/20 translate-x-4 translate-y-4 transition-transform duration-700 ease-out hover:translate-x-6 hover:translate-y-6" />
              <div className="relative overflow-hidden aspect-[3/4]">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  src="/founder.png"
                  alt="Founder portrait"
                  className="w-full h-full object-cover relative z-10 grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-24">
            <ScrollReveal>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-16 text-center">
                <RevealText text="The Curriculum" />
              </h2>
            </ScrollReveal>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Star className="w-8 h-8 text-primary mb-8 transition-transform duration-500 group-hover:scale-110" />,
                title: "Professional Excellence",
                desc: "Workshops designed to focus on skills, techniques and mindset of peak performance and personal effectiveness.",
                link: "/programs"
              },
              {
                icon: <Briefcase className="w-8 h-8 text-primary mb-8 transition-transform duration-500 group-hover:scale-110" />,
                title: "Service Excellence",
                desc: "Define your Service DNA and On-Brand behaviors to present a unified face to your customers.",
                link: "/programs"
              },
              {
                icon: <Users className="w-8 h-8 text-primary mb-8 transition-transform duration-500 group-hover:scale-110" />,
                title: "Team Interventions",
                desc: "Challenge leadership and team-oriented skills through outbound workshops and collaborative experiences.",
                link: "/programs"
              }
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <Link href={item.link}>
                  <div className="card-hover group p-12 bg-card border border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,0,0,0.1)] cursor-pointer h-full flex flex-col">
                    {item.icon}
                    <h3 className="font-serif text-3xl font-bold mb-6">{item.title}</h3>
                    <p className="text-muted-foreground text-lg mb-10 flex-grow font-light leading-relaxed">{item.desc}</p>
                    <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest text-foreground/50 group-hover:text-primary transition-colors mt-auto">
                      Explore <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-card border-y border-border/30 overflow-hidden relative">
        <motion.div 
          className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-primary/5"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { num: 5000, suffix: "+", label: "Global Members" },
              { num: 2, suffix: "B+", prefix: "$", label: "Member Revenue" },
              { num: 40, suffix: "+", label: "Countries" },
              { num: 150, suffix: "+", label: "Corporate Partners" }
            ].map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1} className="px-4 relative group">
                <div className="font-serif text-5xl md:text-6xl font-bold text-primary mb-4 transition-transform duration-500 group-hover:scale-105">
                  {stat.prefix}<CountUp end={stat.num} suffix={stat.suffix} />
                </div>
                <div className="text-sm uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 opacity-20 mix-blend-overlay">
           <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940" alt="" className="w-full h-full object-cover grayscale" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl">
          <ScrollReveal>
            <h2 className="font-serif text-6xl md:text-7xl font-bold mb-10">Ready to Take Your Seat?</h2>
            <p className="text-2xl text-background/80 mb-14 font-light">
              Applications for our next cohort are now open. Join the most powerful network of women leaders globally.
            </p>
            <Button size="lg" className="rounded-none h-16 px-12 text-lg bg-primary hover:bg-white hover:text-foreground text-white transition-all duration-500" asChild>
              <Link href="/community">Apply for Membership</Link>
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
}
