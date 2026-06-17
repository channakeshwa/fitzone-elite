"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AddOnPackages } from "@/components/sections/AddOnPackages";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Salad, Utensils, Apple, CheckCircle2, Flame, Brain, Loader2, Sparkles, Scale } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { aiNutritionPlan, type AINutritionPlanOutput } from "@/ai/flows/ai-nutrition-plan-flow";

export default function NutritionPage() {
  const [goal, setGoal] = useState("");
  const [diet, setDiet] = useState<any>("");
  const [activity, setActivity] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AINutritionPlanOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);
    try {
      const data = await aiNutritionPlan({
        goal,
        dietaryPreference: diet,
        dailyActivity: activity
      });
      setResult(data);
    } catch (error) {
      console.error("Nutrition plan failed:", error);
    } finally {
      setLoading(false);
    }
  };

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
            <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter leading-none">AI Nutrition <br/><span className="text-primary">Architect</span></h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              We don't just count calories; we optimize performance. Use our neural engine to architect a meal plan tailored to your biological requirements.
            </p>
            
            <Card className="bg-card border-white/5 overflow-hidden">
              <CardHeader>
                <CardTitle className="text-sm uppercase tracking-widest flex items-center gap-2">
                  <Brain className="w-4 h-4 text-primary" />
                  Configure Nutrition AI
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleGenerate} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Primary Goal</Label>
                      <Input placeholder="e.g. Muscle Gain" value={goal} onChange={(e) => setGoal(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                      <Label>Diet Preference</Label>
                      <Select value={diet} onValueChange={setDiet}>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Select Diet" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Veg">Vegetarian</SelectItem>
                          <SelectItem value="Non-Veg">Non-Vegetarian</SelectItem>
                          <SelectItem value="Vegan">Vegan</SelectItem>
                          <SelectItem value="Keto">Ketogenic</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Activity Level</Label>
                    <Input placeholder="e.g. 5 days lifting + sedentary desk job" value={activity} onChange={(e) => setActivity(e.target.value)} required />
                  </div>
                  <Button type="submit" className="w-full h-12 uppercase font-black" disabled={loading}>
                    {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "ARCHITECT MEAL PLAN"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="relative min-h-[500px]">
            {loading ? (
              <div className="h-full flex flex-col items-center justify-center border-2 border-dashed border-primary/20 rounded-3xl p-12 text-center space-y-4">
                <Loader2 className="w-12 h-12 text-primary animate-spin" />
                <p className="text-muted-foreground uppercase font-black tracking-widest animate-pulse">Calculating Macros...</p>
              </div>
            ) : result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-700">
                <Card className="bg-secondary/20 border-white/10">
                  <CardHeader>
                    <CardTitle className="text-primary flex items-center gap-2">
                      <Scale className="w-5 h-5" />
                      MACRO BREAKDOWN
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-background/50 rounded-xl text-center border border-white/5">
                      <p className="text-[10px] text-muted-foreground uppercase font-black">Protein</p>
                      <p className="text-2xl font-black text-primary">{result.macros.protein}</p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-xl text-center border border-white/5">
                      <p className="text-[10px] text-muted-foreground uppercase font-black">Carbs</p>
                      <p className="text-2xl font-black text-accent">{result.macros.carbs}</p>
                    </div>
                    <div className="p-4 bg-background/50 rounded-xl text-center border border-white/5">
                      <p className="text-[10px] text-muted-foreground uppercase font-black">Fats</p>
                      <p className="text-2xl font-black text-foreground">{result.macros.fats}</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-card border-white/5">
                  <CardHeader>
                    <CardTitle className="text-sm uppercase tracking-widest flex items-center gap-2">
                      <Utensils className="w-4 h-4 text-accent" />
                      Daily Blueprint
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        { label: "Breakfast", val: result.mealPlan.breakfast },
                        { label: "Lunch", val: result.mealPlan.lunch },
                        { label: "Snack", val: result.mealPlan.snack },
                        { label: "Dinner", val: result.mealPlan.dinner }
                      ].map((m, i) => (
                        <div key={i} className="p-3 bg-background/30 rounded-lg border border-white/5">
                          <p className="text-[10px] uppercase font-black text-primary mb-1">{m.label}</p>
                          <p className="text-xs text-muted-foreground">{m.val}</p>
                        </div>
                      ))}
                    </div>
                    <div className="p-4 bg-primary/10 rounded-xl border border-primary/20">
                      <p className="text-xs font-bold italic">"<Sparkles className="inline w-3 h-3 mr-1" />{result.proTip}"</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <div className="h-full border-2 border-dashed border-muted rounded-3xl flex flex-col items-center justify-center p-12 text-center space-y-4">
                <Image 
                  src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&h=800&auto=format&fit=crop" 
                  alt="Healthy Meal" 
                  width={400} 
                  height={400} 
                  className="rounded-2xl opacity-40 grayscale"
                />
                <h3 className="text-xl font-headline font-bold text-muted-foreground/50 uppercase tracking-widest">Awaiting Bio-Input</h3>
              </div>
            )}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {[
            { icon: Utensils, title: "Meal Blueprinting", desc: "Scientific portion control" },
            { icon: Salad, title: "Metabolic Profiling", desc: "Burn optimization" },
            { icon: Apple, title: "Supp Advisory", desc: "Precision lab analysis" }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-card border border-white/5 rounded-3xl flex flex-col items-center gap-4 text-center group hover:border-primary/50 transition-all">
              <div className="p-4 bg-primary/10 rounded-2xl group-hover:scale-110 transition-transform">
                <item.icon className="w-10 h-10 text-primary" />
              </div>
              <div>
                <h4 className="text-lg font-bold uppercase tracking-widest">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <AddOnPackages />
      </div>
      <Footer />
    </main>
  );
}
