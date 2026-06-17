"use client";

import { useState } from "react";
import { aiWorkoutBlueprintTool, type AIWorkoutBlueprintToolOutput } from "@/ai/flows/ai-workout-blueprint-tool-flow";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2, Sparkles, CheckCircle2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export function AIWorkoutGenerator() {
  const [bmi, setBmi] = useState<string>("");
  const [goals, setGoals] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIWorkoutBlueprintToolOutput | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await aiWorkoutBlueprintTool({
        bmi: parseFloat(bmi),
        fitnessGoals: goals
      });
      setResult(data);
    } catch (error) {
      console.error("Failed to generate split:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-tool" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-sm">
            <Sparkles className="w-4 h-4" />
            Gen-AI Powered
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold">WORKOUT BLUEPRINT</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our neural-engine analyzes your physiological profile to architect the ultimate 3-day split tailored specifically to your objectives.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 items-start">
          <Card className="lg:col-span-2 border-primary/20 bg-card/50">
            <CardHeader>
              <CardTitle>Configure Your Profile</CardTitle>
              <CardDescription>Enter your metrics for AI analysis.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGenerate} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="bmi">Current BMI</Label>
                  <Input 
                    id="bmi" 
                    type="number" 
                    step="0.1" 
                    placeholder="e.g. 24.5" 
                    value={bmi} 
                    onChange={(e) => setBmi(e.target.value)}
                    required
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goals">Fitness Objectives</Label>
                  <Textarea 
                    id="goals" 
                    placeholder="e.g. Build explosive leg power and improve core stability" 
                    value={goals}
                    onChange={(e) => setGoals(e.target.value)}
                    required
                    className="bg-background/50 min-h-[120px]"
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full h-12 font-bold" 
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      ARCHITECTING...
                    </>
                  ) : (
                    "GENERATE BLUEPRINT"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="lg:col-span-3">
            {result ? (
              <Card className="border-accent/20 bg-card/80 animate-in fade-in slide-in-from-right-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle2 className="text-accent w-6 h-6" />
                    Personalized 3-Day Split
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="day1" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 bg-background/50">
                      <TabsTrigger value="day1" className="font-bold">DAY 1</TabsTrigger>
                      <TabsTrigger value="day2" className="font-bold">DAY 2</TabsTrigger>
                      <TabsTrigger value="day3" className="font-bold">DAY 3</TabsTrigger>
                    </TabsList>
                    
                    {[1, 2, 3].map((num) => {
                      const dayKey = `day${num}` as keyof typeof result;
                      const dayData = result[dayKey] as any;
                      if (!dayData) return null;
                      return (
                        <TabsContent key={dayKey} value={dayKey} className="space-y-4 py-4">
                          <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                            <h4 className="text-primary font-bold uppercase text-sm tracking-widest mb-1">Primary Focus</h4>
                            <p className="text-xl font-headline font-semibold">{dayData.focus}</p>
                          </div>
                          <div className="space-y-2">
                            <h4 className="text-muted-foreground font-semibold text-sm uppercase tracking-widest">Exercise Protocol</h4>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                              {dayData.exercises.map((ex: string, i: number) => (
                                <li key={i} className="flex items-center gap-3 p-3 bg-secondary/50 rounded-md border border-white/5 text-sm">
                                  <div className="h-6 w-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold">
                                    0{i+1}
                                  </div>
                                  {ex}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </TabsContent>
                      );
                    })}
                  </Tabs>
                  <p className="mt-6 text-[10px] text-muted-foreground italic leading-relaxed border-t border-white/5 pt-4">
                    {result.disclaimer}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="h-full min-h-[400px] border-2 border-dashed border-muted rounded-2xl flex flex-col items-center justify-center text-center p-12 space-y-4">
                <div className="p-4 rounded-full bg-muted/50">
                  <Sparkles className="w-12 h-12 text-muted" />
                </div>
                <div>
                  <h3 className="text-xl font-headline font-bold text-muted-foreground">Awaiting Configuration</h3>
                  <p className="text-sm text-muted-foreground">Complete the profile to generate your AI-optimized training split.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}