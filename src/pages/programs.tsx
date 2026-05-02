import { Layout } from "@/components/layout/Layout";
import { RevealText } from "@/components/ui/reveal-text";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { InteractiveList, InteractiveListItemProps } from "@/components/ui/interactive-list";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

const programCategories = [
  {
    category: "Executive Mastery",
    items: [
      {
        id: "boardroom",
        title: "Boardroom Mentorship",
        description: "A 6-month intensive for directors and VP-level leaders preparing for C-suite transition. We focus on strategic elevation, executive presence, and navigating complex stakeholder environments.",
        details: [
          { label: "Duration", value: "6 Months" },
          { label: "Format", value: "Hybrid" }
        ],
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2069&auto=format&fit=crop",
        link: "/contact",
        actionText: "Apply Now"
      },
      {
        id: "strategic",
        title: "Strategic Influence",
        description: "Master the chess game of corporate dynamics. Learn to shape outcomes before the meeting starts, build high-leverage alliances, and communicate with unshakeable authority.",
        details: [
          { label: "Duration", value: "8 Weeks" },
          { label: "Format", value: "Online Cohort" }
        ],
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop",
        link: "/contact",
        actionText: "Apply Now"
      }
    ]
  },
  {
    category: "Brand & Authority",
    items: [
      {
        id: "personal-brand",
        title: "Brand Architecture",
        description: "Transform your expertise into industry authority. Craft a narrative that attracts high-level opportunities and positions you as the definitive voice in your sector.",
        details: [
          { label: "Duration", value: "4 Weeks" },
          { label: "Format", value: "Online Cohort" }
        ],
        image: "https://images.unsplash.com/photo-1588702545922-762881881b21?q=80&w=2940&auto=format&fit=crop",
        link: "/contact"
      },
      {
        id: "linkedin",
        title: "LinkedIn Dominance",
        description: "Tactical execution for executives to dominate thought leadership on the world's largest professional network without spending hours a day online.",
        details: [
          { label: "Duration", value: "Self-Paced" },
          { label: "Format", value: "Digital Course" }
        ],
        image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2874&auto=format&fit=crop",
        link: "/contact"
      }
    ]
  },
  {
    category: "Founder & Entrepreneur",
    items: [
      {
        id: "startup",
        title: "Startup Edge",
        description: "For female founders scaling from Seed to Series B. Manage boards, build resilient culture, and lead through hyper-growth without burning out.",
        details: [
          { label: "Duration", value: "12 Weeks" },
          { label: "Format", value: "Hybrid Cohort" }
        ],
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop",
        link: "/contact"
      },
      {
        id: "negotiation",
        title: "Negotiation Masterclass",
        description: "From term sheets to vendor contracts. Learn the aggressive, elegant negotiation strategies that win the deals others walk away from.",
        details: [
          { label: "Duration", value: "2 Days" },
          { label: "Format", value: "In-Person Intensive" }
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
