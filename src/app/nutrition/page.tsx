
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AddOnPackages } from "@/components/sections/AddOnPackages";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Salad, Utensils, Apple } from "lucide-react";
import Link from "next/link";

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
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter">Precision Nutrition</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Training is only half the battle. Our experts architect your diet to ensure your biology supports your ambitions.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { icon: Utensils, title: "Meal Plans" },
                { icon: Salad, title: "Macro Tracking" },
                { icon: Apple, title: "Supplementation" }
              ].map((item, i) => (
                <div key={i} className="p-6 bg-card border border-white/5 rounded-2xl flex flex-col items-center gap-4 text-center">
                  <item.icon className="w-8 h-8 text-primary" />
                  <span className="font-bold text-sm uppercase tracking-widest">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden border border-white/5">
             <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&h=800&auto=format&fit=crop" alt="Healthy Food" className="object-cover w-full h-full" />
             <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          </div>
        </div>
        <AddOnPackages />
      </div>
      <Footer />
    </main>
  );
}
