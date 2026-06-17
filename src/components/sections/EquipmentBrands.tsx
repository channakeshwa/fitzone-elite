
export function EquipmentBrands() {
  const brands = ["Life Fitness", "Hammer Strength", "Technogym", "Eleiko", "Rogue"];

  return (
    <section className="py-16 px-6 bg-background border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center gap-8">
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">ENGINEERED BY THE BEST</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-50 grayscale hover:grayscale-0 transition-all">
            {brands.map((brand) => (
              <span key={brand} className="text-2xl md:text-3xl font-headline font-black tracking-tighter text-foreground whitespace-nowrap">
                {brand.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
