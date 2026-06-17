
"use client";

import { useState } from "react";
import { Check, Crown, Flame, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const plans = [
  {
    name: "CORE Split",
    icon: Zap,
    monthlyPrice: "999",
    annualPrice: "9,999",
    tag: "Essential",
    features: [
      "Full Gym Access 24/7",
      "Digital Workout Tracking",
      "Complimentary Lockers",
      "Standard Shower Access"
    ],
    color: "primary"
  },
  {
    name: "ELITE Velocity",
    icon: Flame,
    monthlyPrice: "1,999",
    annualPrice: "19,999",
    tag: "Most Popular",
    features: [
      "Everything in CORE",
      "Unlimited Group Classes",
      "Biometric Performance Scans",
      "1x Personal Training Session/mo",
      "Recovery Zone Access"
    ],
    color: "accent",
    featured: true
  },
  {
    name: "SUMMIT Protocol",
    icon: Crown,
    monthlyPrice: "3,499",
    annualPrice: "34,999",
    tag: "Ultra-Premium",
    features: [
      "Everything in ELITE",
      "Weekly 1-on-1 Training",
      "Custom Nutrition Architect",
      "Private Lounge Access",
      "Complimentary Laundry Service",
      "Physio Recovery Priority"
    ],
    color: "primary"
  }
];

export function MembershipPlans() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="plans" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">MEMBERSHIP ARCHITECTURE</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Select the tier that aligns with your performance goals.</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-16">
          <Label className={!isAnnual ? "text-foreground font-bold" : "text-muted-foreground"}>Monthly</Label>
          <Switch 
            checked={isAnnual}
            onCheckedChange={setIsAnnual}
          />
          <Label className={isAnnual ? "text-foreground font-bold" : "text-muted-foreground"}>
            Annual <span className="text-primary text-xs">(SAVE 20%)</span>
          </Label>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <div 
              key={i} 
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-500 hover:scale-105 ${
                plan.featured 
                ? 'bg-gradient-to-br from-card to-background border-accent shadow-2xl shadow-accent/10' 
                : 'bg-card border-white/5'
              }`}
            >
              {plan.featured && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-accent text-accent-foreground font-black px-4 py-1">BEST VALUE</Badge>
                </div>
              )}
              
              <div className="mb-8">
                <plan.icon className={`w-12 h-12 mb-4 ${plan.featured ? 'text-accent' : 'text-primary'}`} />
                <h3 className="text-2xl font-headline font-bold mb-1">{plan.name}</h3>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{plan.tag}</p>
              </div>

              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-headline font-black">₹</span>
                <span className="text-6xl font-headline font-black tracking-tighter">
                  {isAnnual ? plan.annualPrice : plan.monthlyPrice}
                </span>
                <span className="text-muted-foreground font-bold">{isAnnual ? "/YR" : "/MO"}</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <div className={`mt-0.5 rounded-full p-1 ${plan.featured ? 'bg-accent/20 text-accent' : 'bg-primary/20 text-primary'}`}>
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.featured ? "default" : "outline"}
                className={`w-full h-14 text-lg font-bold ${plan.featured ? 'bg-accent hover:bg-accent/90' : 'border-muted hover:bg-muted/10'}`}
              >
                START MEMBERSHIP
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
