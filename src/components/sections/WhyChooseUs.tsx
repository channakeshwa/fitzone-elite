
import { ShieldCheck, Cpu, Clock, Trophy, Users, HeartPulse, MoveRight } from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: Cpu,
    title: "AI Fitness Assessment",
    description: "Neural algorithms architect your workout recommendation based on real-time biometric data.",
    href: "/assessment"
  },
  {
    icon: Trophy,
    title: "Elite Personal Training",
    description: "50+ certified professionals including Olympic-level strength coaches.",
    href: "/trainers"
  },
  {
    icon: ShieldCheck,
    title: "World Class Equipment",
    description: "Highest hygiene standards and premium equipment from Life Fitness & Hammer Strength.",
    href: "/equipment"
  },
  {
    icon: Clock,
    title: "24/7 Member Support",
    description: "Dedicated assistance via WhatsApp, phone, or email whenever you need it.",
    href: "/contact"
  },
  {
    icon: HeartPulse,
    title: "Recovery & Nutrition",
    description: "Dedicated recovery zones and precision diet architecture for your biology.",
    href: "/nutrition"
  },
  {
    icon: Users,
    title: "Community Challenges",
    description: "Join the most motivated community of performance seekers and win challenges.",
    href: "/success-stories"
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">WHY FITZONE ELITE?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">We don't just provide a gym; we provide the architecture for peak performance.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <Link key={i} href={f.href}>
              <div className="p-8 h-full rounded-3xl bg-card border border-white/5 hover:border-primary/40 hover:bg-secondary/20 transition-all group cursor-pointer">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <f.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-headline font-bold mb-3">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest">
                  Learn More <MoveRight className="w-3 h-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
