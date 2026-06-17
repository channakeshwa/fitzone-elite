
import { ShieldCheck, Cpu, Clock, Trophy, Users, HeartPulse } from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI-Powered Training",
    description: "Neural algorithms architect your workout splits based on real-time biometric data."
  },
  {
    icon: Trophy,
    title: "Elite Coaching",
    description: "50+ certified professionals including Olympic-level strength coaches."
  },
  {
    icon: ShieldCheck,
    title: "World-Class Safety",
    description: "Highest hygiene standards and premium equipment maintenance protocols."
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Your training shouldn't be limited by time. Access the facility whenever inspiration strikes."
  },
  {
    icon: HeartPulse,
    title: "Physio-Recovery",
    description: "Dedicated recovery zones with ice baths, infrared saunas, and sports massage."
  },
  {
    icon: Users,
    title: "The Elite Cohort",
    description: "Train alongside Bangalore's most motivated community of performance seekers."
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
            <div key={i} className="p-8 rounded-3xl bg-card border border-white/5 hover:border-primary/20 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <f.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-headline font-bold mb-3">{f.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
