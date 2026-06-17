
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Star, MessageSquare } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function ConsultationForm() {
  return (
    <section id="consultation" className="py-24 px-6 relative bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest">
              <Star className="w-3 h-3 fill-yellow-500" />
              4.9/5 RATING ON GOOGLE
            </div>
            <h2 className="text-4xl md:text-6xl font-headline font-bold">READY TO START YOUR EVOLUTION?</h2>
            <p className="text-muted-foreground text-xl leading-relaxed">
              Book a free performance consultation and facility tour today. No obligations. Just pure elite engineering.
            </p>
            <div className="space-y-4">
              <div className="p-6 bg-card rounded-2xl border border-white/5 flex gap-4">
                <div className="h-10 w-10 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Star className="w-5 h-5 fill-primary" />
                </div>
                <p className="text-sm text-muted-foreground italic">
                  "Best gym experience I've ever had. The AI workout plans actually work and the equipment is top notch." 
                  <span className="block mt-2 font-bold text-foreground not-italic">— Amit R. (Verified Member)</span>
                </p>
              </div>
            </div>
          </div>

          <Card className="bg-card border-white/10 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <CardContent className="p-10 relative z-10">
              <div className="mb-8">
                <h3 className="text-2xl font-headline font-bold mb-2">Free Consultation</h3>
                <p className="text-muted-foreground text-sm uppercase tracking-widest font-bold">Initial Screening Form</p>
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input placeholder="Your Name" className="bg-background/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input placeholder="+91 XXX XXX XXXX" className="bg-background/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" placeholder="email@example.com" className="bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label>Primary Fitness Goal</Label>
                  <Input placeholder="Weight Loss / Muscle Gain / Endurance" className="bg-background/50" />
                </div>
                <Button className="w-full h-14 font-black uppercase tracking-widest gap-2">
                  BOOK FREE TOUR
                  <MessageSquare className="w-5 h-5" />
                </Button>
                <p className="text-[10px] text-center text-muted-foreground uppercase tracking-widest font-bold">
                  By clicking, you agree to our privacy protocols.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
