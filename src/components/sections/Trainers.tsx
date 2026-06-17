import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Instagram, Twitter, Linkedin } from "lucide-react";

const trainers = [
  {
    id: "trainer-1",
    name: "Marcus Vane",
    specialty: "Strength & Conditioning",
    bio: "Former Olympic weightlifting coach with 15+ years experience.",
    certifications: ["CSCS", "USAW Level 2"]
  },
  {
    id: "trainer-2",
    name: "Elena Rossi",
    specialty: "Body Recomposition",
    bio: "Nutrition expert and competitive physique specialist.",
    certifications: ["NASM-CPT", "PN1"]
  },
  {
    id: "trainer-3",
    name: "Julian Brooks",
    specialty: "Hypertrophy Architect",
    bio: "Expert in muscle growth through high-intensity training protocols.",
    certifications: ["ACE Master", "FMS"]
  }
];

export function Trainers() {
  return (
    <section id="trainers" className="py-24 px-6 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">ELITE COHORT</h2>
            <p className="text-muted-foreground max-w-xl">Our world-class professionals are dedicated to architecting your physical transformation.</p>
          </div>
          <Button variant="link" className="text-primary font-bold tracking-widest uppercase hover:no-underline">View All Coaches</Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {trainers.map((trainer) => {
            const img = PlaceHolderImages.find(p => p.id === trainer.id);
            return (
              <div key={trainer.id} className="group relative bg-card rounded-3xl overflow-hidden border border-white/5 transition-all duration-500 hover:border-primary/50">
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image 
                    src={img?.imageUrl || ""} 
                    alt={trainer.name} 
                    fill 
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    data-ai-hint="gym trainer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border-white/5"><Instagram className="w-4 h-4" /></Button>
                      <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border-white/5"><Twitter className="w-4 h-4" /></Button>
                      <Button size="icon" variant="secondary" className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border-white/5"><Linkedin className="w-4 h-4" /></Button>
                    </div>
                    <h3 className="text-2xl font-headline font-bold mb-1">{trainer.name}</h3>
                    <p className="text-primary text-sm font-bold uppercase tracking-widest mb-4">{trainer.specialty}</p>
                    <div className="flex flex-wrap gap-2 mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                      {trainer.certifications.map(cert => (
                        <Badge key={cert} variant="outline" className="bg-white/5 border-white/10 text-[10px] font-bold">{cert}</Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-primary/20 backdrop-blur-md border border-primary/30 hover:bg-primary text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-300">
                      BOOK SESSION
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}