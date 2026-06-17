"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Activity, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export function BMICalculator() {
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");

  const bmi = useMemo(() => {
    const w = parseFloat(weight);
    const h = parseFloat(height) / 100;
    if (w && h) return (w / (h * h)).toFixed(1);
    return null;
  }, [weight, height]);

  const bmiData = useMemo(() => {
    const value = parseFloat(bmi || "0");
    if (value === 0) return { label: "Unknown", color: "text-muted", percent: 0 };
    if (value < 18.5) return { label: "Underweight", color: "text-blue-400", percent: 20 };
    if (value < 25) return { label: "Normal", color: "text-green-400", percent: 45 };
    if (value < 30) return { label: "Overweight", color: "text-yellow-400", percent: 70 };
    return { label: "Obese", color: "text-red-400", percent: 90 };
  }, [bmi]);

  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">PHYSIO ANALYTICS</h2>
          <p className="text-muted-foreground">Calculate your Performance Index in seconds.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center bg-card p-8 rounded-3xl border border-white/5 shadow-2xl shadow-primary/5">
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="weight" className="text-lg font-semibold">Weight (kg)</Label>
              <Input 
                id="weight" 
                type="number" 
                placeholder="e.g. 80" 
                className="h-14 text-xl bg-background/50 border-muted"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="height" className="text-lg font-semibold">Height (cm)</Label>
              <Input 
                id="height" 
                type="number" 
                placeholder="e.g. 185" 
                className="h-14 text-xl bg-background/50 border-muted"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
              />
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-8 bg-secondary/50 rounded-2xl border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4">
              <TooltipProvider>
                <Tooltip>
                  <TooltipTrigger>
                    <Info className="w-5 h-5 text-muted-foreground" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">BMI is a screening tool, not a diagnosis of body fatness or health.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            </div>
            
            <Activity className="w-8 h-8 text-primary mb-4 opacity-50" />
            
            <div className="text-center space-y-1">
              <span className="text-sm uppercase tracking-widest text-muted-foreground font-bold">BMI SCORE</span>
              <div className={`text-6xl font-headline font-black transition-colors ${bmi ? 'text-foreground' : 'text-muted'}`}>
                {bmi || "--"}
              </div>
              <div className={`font-bold uppercase tracking-wider text-sm ${bmiData.color}`}>
                {bmiData.label}
              </div>
            </div>

            <div className="w-full mt-8 space-y-2">
              <div className="flex justify-between text-[10px] text-muted-foreground font-bold px-1">
                <span>0</span>
                <span>18.5</span>
                <span>25</span>
                <span>30</span>
                <span>40+</span>
              </div>
              <Progress value={bmiData.percent} className="h-2 bg-background" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}