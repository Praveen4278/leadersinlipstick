import { Layout } from "@/components/layout/Layout";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { InteractiveList, InteractiveListItemProps } from "@/components/ui/interactive-list";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const programCategories = [
  {
    category: "Professional Excellence",
    items: [
      {
        id: "executive-presence",
        title: "Executive Presence",
        description: "A workshop that helps understand, etch, demonstrate and practice one’s executive personality quotient. Focus on the effective and conscious use of body, tonality, and posture to create impact.",
        details: [
          { label: "Focus", value: "Mindset & Body" },
          { label: "Method", value: "Experiential" }
        ],
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop",
        link: "/contact",
        actionText: "Explore"
      },
      {
        id: "presentation-engineering",
        title: "Presentation Engineering",
        description: "A workshop for enhanced presentation design, confidence and delivery and increased audience engagement. Convert ideas to business cases using strategic value propositioning.",
        details: [
          { label: "Skill", value: "Communication" },
          { label: "Outcome", value: "Audience Impact" }
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop",
        link: "/contact",
        actionText: "Explore"
      }
    ]
  },
  {
    category: "Service Excellence",
    items: [
      {
        id: "customer-centric",
        title: "The Customer Centric Leader",
        description: "Certifying managers on critical service skills and creating a customer-centric culture within teams through coaching, training, and leading by examples.",
        details: [
          { label: "Role", value: "Leadership" },
          { label: "Focus", value: "Culture" }
        ],
        image: "https://images.unsplash.com/photo-1588702545922-762881881b21?q=80&w=2940&auto=format&fit=crop",
        link: "/contact"
      },
      {
        id: "branded-service",
        title: "Branded Customer Service",
        description: "A brand lab that helps define the Service DNA, competitive advantage, and On-Brand behaviors to present a unified face to end customers.",
        details: [
          { label: "Focus", value: "Brand DNA" },
          { label: "Method", value: "Brand Lab" }
        ],
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop",
        link: "/contact"
      }
    ]
  },
  {
    category: "Team & Outbound",
    items: [
      {
        id: "outbound",
        title: "Outbound Collaborative",
        description: "An outbound workshop that challenges leadership and team skills towards themes like peak performance, initiative, and result-orientation.",
        details: [
          { label: "Focus", value: "Teamwork" },
          { label: "Type", value: "Outbound" }
        ],
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop",
        link: "/contact"
      },
      {
        id: "theatre",
        title: "Theatre of the Oppressed",
        description: "A workshop focusing on engagement and feedback using theatre, art, dance, and movement therapy to confront corporate issues.",
        details: [
          { label: "Method", value: "Art Therapy" },
          { label: "Focus", value: "Dialoguing" }
        ],
        image: "https://images.unsplash.com/photo-1554200876-56c2f25224fa?q=80&w=2940&auto=format&fit=crop",
        link: "/contact"
      }
    ]
  }
];

export default function Programs() {
  return (
    <Layout>
      <section className="pt-40 pb-32 md:pt-48 md:pb-40 bg-card border-b border-border/30 relative overflow-hidden">
        {/* Subtle dynamic background noise/texture */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl">
            <ScrollReveal>
              <span className="text-primary uppercase tracking-widest text-sm font-bold mb-6 block">The Curriculum</span>
            </ScrollReveal>
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-8">
              <RevealText text="Sharpen Your Edge." />
            </h1>
            <ScrollReveal delay={0.2}>
              <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl">
                Elite curriculum designed by operators, for operators. No fluff. Just tactical, high-leverage frameworks to scale your impact.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-32 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-40">
            {programCategories.map((category, idx) => (
              <div key={idx} className="relative">
                <ScrollReveal>
                  <h2 className="font-serif text-3xl md:text-4xl font-bold mb-10 text-foreground/90 pl-4 md:pl-8 border-l-4 border-primary">
                    {category.category}
                  </h2>
                </ScrollReveal>
                
                <InteractiveList items={category.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 bg-foreground text-background text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8">Not sure where to start?</h2>
          <p className="text-xl text-background/80 mb-10 font-light max-w-2xl mx-auto">
            Book a complimentary strategy call with our advisors to map out your executive development plan.
          </p>
          <Button size="lg" className="rounded-none bg-primary hover:bg-primary/90 text-white px-10">
            Book Consultation
          </Button>
        </div>
      </section>
    </Layout>
  );
}
