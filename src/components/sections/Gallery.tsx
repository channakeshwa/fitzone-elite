import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export function Gallery() {
  const galleryImages = [
    { id: 'gallery-1', span: 'col-span-1 row-span-1' },
    { id: 'gallery-2', span: 'col-span-1 row-span-2' },
    { id: 'gallery-3', span: 'col-span-2 row-span-1' },
    { id: 'gallery-4', span: 'col-span-1 row-span-1' },
  ];

  return (
    <section id="gallery" className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tighter">THE VAULT</h2>
          <p className="text-muted-foreground">Architectural excellence meets high-performance engineering.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
          {galleryImages.map((item, i) => {
            const img = PlaceHolderImages.find(p => p.id === item.id);
            return (
              <div 
                key={i} 
                className={`${item.span} relative rounded-3xl overflow-hidden group border border-white/5`}
              >
                <Image 
                  src={img?.imageUrl || ""} 
                  alt={img?.description || ""} 
                  fill 
                  className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                  data-ai-hint="gym environment"
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center pointer-events-none">
                  <div className="p-4 bg-background/80 backdrop-blur-md rounded-xl border border-white/10 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <span className="text-xs font-bold tracking-widest uppercase">{img?.description}</span>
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