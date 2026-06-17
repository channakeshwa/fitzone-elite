import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImg?.imageUrl || ""}
          alt="FitZone Elite Interior"
          fill
          className="object-cover brightness-[0.4]"
          priority
          data-ai-hint="luxury gym"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center lg:text-left grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            NOW OPEN IN DOWNTOWN
          </div>
          
          <h1 className="text-6xl md:text-8xl font-headline font-bold leading-tight tracking-tighter">
            ELITE <br/>
            <span className="text-primary italic">PERFORMANCE</span> <br/>
            DEFINED.
          </h1>
          
          <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
            Experience the pinnacle of fitness at FitZone Elite. Ultra-modern equipment meets professional guidance in an environment built for champions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <Button size="lg" className="h-14 px-8 text-lg font-bold gap-2 group transition-all hover:gap-4">
              JOIN THE ELITE
              <MoveRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="h-14 px-8 text-lg font-bold border-muted hover:bg-muted/10">
              EXPLORE PLANS
            </Button>
          </div>
        </div>

        <div className="hidden lg:flex justify-end animate-in fade-in zoom-in duration-1000 delay-200">
          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            <div className="bg-card/50 backdrop-blur-md p-8 rounded-2xl border border-white/5 space-y-2">
              <span className="text-4xl font-headline font-bold text-primary">24/7</span>
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Access Anytime</p>
            </div>
            <div className="bg-card/50 backdrop-blur-md p-8 rounded-2xl border border-white/5 space-y-2 mt-8">
              <span className="text-4xl font-headline font-bold text-accent">50+</span>
              <p className="text-sm text-muted-foreground uppercase tracking-widest font-semibold">Pro Trainers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}