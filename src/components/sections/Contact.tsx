import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold mb-6">SECURE YOUR LEGACY</h2>
              <p className="text-muted-foreground text-lg">Initial consultations are strictly by appointment only. Submit your details for acquisition screening.</p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">HQ Location</h4>
                  <p className="text-muted-foreground">77 High Performance Plaza, New York, NY 10001</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                  <Mail className="text-accent w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Communications</h4>
                  <p className="text-muted-foreground">elite@fitzone.com</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone className="text-foreground w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Direct Line</h4>
                  <p className="text-muted-foreground">+1 (800) FIT-ELITE</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-10 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <form className="space-y-6 relative z-10">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="John Wick" className="h-12 bg-background/50" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="john@continental.com" className="h-12 bg-background/50" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="interest">Primary Area of Interest</Label>
                <Input id="interest" placeholder="Performance Coaching / Recovery / Elite Membership" className="h-12 bg-background/50" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Performance Goals</Label>
                <Textarea id="message" placeholder="Tell us what you aim to achieve..." className="min-h-[150px] bg-background/50" />
              </div>
              <Button size="lg" className="w-full h-14 font-black tracking-widest uppercase gap-2">
                INITIATE ACQUISITION
                <Send className="w-5 h-5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}