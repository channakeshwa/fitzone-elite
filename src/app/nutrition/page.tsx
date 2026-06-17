import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AddOnPackages } from "@/components/sections/AddOnPackages";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Salad, Utensils, Apple, CheckCircle2, Flame, Brain } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function NutritionPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <Flame className="w-3 h-3 fill-primary" />
              METABOLIC OPTIMIZATION
            </div>
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter leading-none">Precision <br/><span className="text-primary">Nutrition</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Training is only half the battle. Our experts architect your diet to ensure your biology supports your highest ambitions. We don't just count calories; we optimize performance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Utensils, title: "Meal Plans", desc: "Chef-designed prep" },
                { icon: Salad, title: "Macro Tracking", desc: "Scientific precision" },
                { icon: Apple, title: "Supplementation", desc: "Bio-individual labs" }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-card border border-white/5 rounded-2xl flex flex-col items-center gap-4 text-center group hover:border-primary/50 transition-colors">
                  <div className="p-3 bg-primary/10 rounded-xl group-hover:scale-110 transition-transform">
                    <item.icon className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <span className="block font-bold text-sm uppercase tracking-widest">{item.title}</span>
                    <span className="text-[10px] text-muted-foreground font-semibold uppercase">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-[4/5] lg:aspect-square rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
             <Image 
               src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&h=800&auto=format&fit=crop" 
               alt="Healthy Performance Meal" 
               fill 
               className="object-cover"
               data-ai-hint="healthy meal"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
             <div className="absolute bottom-8 left-8 right-8 p-6 bg-background/40 backdrop-blur-xl border border-white/10 rounded-2xl">
                <p className="text-sm italic text-foreground/90">"The nutrition blueprint I received was the missing link in my transformation. Energy levels are at an all-time high."</p>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-primary">— Sarah J., Elite Member</p>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-24">
          <div className="p-10 rounded-3xl bg-secondary/20 border border-white/5 space-y-6">
            <Brain className="w-12 h-12 text-accent" />
            <h2 className="text-3xl font-headline font-bold uppercase">The Science</h2>
            <p className="text-muted-foreground">Our approach is rooted in sports science. We analyze your metabolic rate, body composition, and training volume to create a sustainable, results-driven plan.</p>
            <ul className="space-y-4">
              {[
                "Hormonal Balance Optimization",
                "Inflammation Reduction Protocols",
                "Glycemic Index Management",
                "Advanced Hydration Strategies"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-sm font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative rounded-3xl overflow-hidden border border-white/5 group">
            <Image 
              src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&h=600&auto=format&fit=crop" 
              alt="Professional Meal Prep" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              data-ai-hint="meal prep"
            />
            <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors" />
          </div>
        </div>

        <AddOnPackages />
      </div>
      <Footer />
    </main>
  );
}
