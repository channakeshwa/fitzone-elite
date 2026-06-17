"use client";

import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";
import { Card } from "@/components/ui/card";
import { Sparkles, Camera } from "lucide-react";

export function Gallery() {
  // Use a wider range of images for the vault
  const galleryImages = [
    { id: 'gallery-1', span: 'col-span-1 row-span-1' },
    { id: 'gallery-2', span: 'col-span-1 row-span-2' },
    { id: 'gallery-3', span: 'col-span-2 row-span-1' },
    { id: 'gallery-6', span: 'col-span-1 row-span-1' },
    { id: 'gallery-4', span: 'col-span-1 row-span-1' },
    { id: 'gallery-5', span: 'col-span-2 row-span-1' },
    { id: 'hero-bg', span: 'col-span-2 row-span-2' },
    { id: 'trainer-1', span: 'col-span-1 row-span-1' },
    { id: 'trainer-2', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section id="gallery" className="py-24 px-6 overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-[0.2em]">
            <Camera className="w-3 h-3" />
            FACILITY TOUR
          </div>
          <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tighter">THE VAULT</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience our 4-star performance environment. Every zone is engineered for high-intensity focus and absolute results.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[150px] md:auto-rows-[200px]">
          {galleryImages.map((item, i) => {
            const img = PlaceHolderImages.find(p => p.id === item.id);
            return (
              <div 
                key={i} 
                className={`${item.span} relative rounded-3xl overflow-hidden group border border-white/5 bg-card transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10`}
              >
                <Image 
                  src={img?.imageUrl || `https://picsum.photos/seed/${i}/800/600`} 
                  alt={img?.description || "Gym gallery image"} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-1"
                  data-ai-hint="gym facility"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <p className="text-[10px] font-black tracking-[0.2em] text-primary uppercase mb-1">FITZONE ELITE</p>
                    <span className="text-xs font-bold tracking-widest uppercase text-white">{img?.description}</span>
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
