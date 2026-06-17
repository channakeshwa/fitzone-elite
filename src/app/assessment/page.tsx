
"use client";

import { useState } from "react";
import { aiFitnessAssessment, type AIFitnessAssessmentOutput } from "@/ai/flows/ai-fitness-assessment-flow";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function AssessmentPage() {
  const [age, setAge] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [goal, setGoal] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIFitnessAssessmentOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await aiFitnessAssessment({
        age: parseInt(age),
        weight: parseFloat(weight),
        height: parseFloat(height),
        goal: goal
      });
      setResult(data);
    } catch (error) {
      console.error("Assessment failed:", error);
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
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-headline font-bold uppercase tracking-tighter">AI Fitness Assessment</h1>
              <p className="text-muted-foreground text-xl leading-relaxed">
                Enter your metrics for an AI-powered physiological profile analysis and a custom training recommendation.
              </p>
            </div>

            <Card className="border-primary/20 bg-card/50">
              <CardContent className="pt-6">
                <form onSubmit={handleGenerate} className="space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="age">Age</Label>
                      <Input id="age" type="number" placeholder="25" value={age} onChange={(e) => setAge(e.target.value)} required className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="weight">Weight (kg)</Label>
                      <Input id="weight" type="number" placeholder="80" value={weight} onChange={(e) => setWeight(e.target.value)} required className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="height">Height (cm)</Label>
                      <Input id="height" type="number" placeholder="180" value={height} onChange={(e) => setHeight(e.target.value)} required className="bg-background/50" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goal">Primary Goal</Label>
                    <Input id="goal" placeholder="e.g. Fat loss and core strength" value={goal} onChange={(e) => setGoal(e.target.value)} required className="bg-background/50" />
                  </div>
                  <Button type="submit" className="w-full h-14 font-black tracking-widest uppercase" disabled={loading}>
                    {loading ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" /> ANALYZING...</> : "GENERATE ASSESSMENT"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="relative min-h-[500px]">
            {result ? (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-primary">
                      <Sparkles className="w-5 h-5" />
                      YOUR PERFORMANCE SUMMARY
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-lg italic text-foreground/90 leading-relaxed">"{result.summary}"</p>
                    <div className="p-4 bg-background/50 rounded-xl border border-white/5">
                      <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-2">Recommendation</h4>
                      <p className="text-foreground">{result.recommendation}</p>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-secondary/20 border-white/5">
                    <CardHeader><CardTitle className="text-sm uppercase tracking-widest">Sample Protocol</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {result.sampleExercises.map((ex, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-accent" />
                            {ex}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="bg-accent/5 border-accent/20">
                    <CardHeader><CardTitle className="text-sm uppercase tracking-widest text-accent">Nutrition Tip</CardTitle></CardHeader>
                    <CardContent>
                      <p className="text-sm">{result.nutritionalTip}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <div className="h-full border-2 border-dashed border-muted rounded-3xl flex flex-col items-center justify-center p-12 text-center space-y-4">
                <div className="p-6 rounded-full bg-muted/20">
                  <Sparkles className="w-12 h-12 text-muted-foreground opacity-20" />
                </div>
                <h3 className="text-xl font-headline font-bold text-muted-foreground/50 uppercase tracking-widest">Awaiting Analysis</h3>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
