
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const transformationStories = [
  {
    id: "transform-1",
    name: "Rahul Sharma",
    result: "Lost 18kg in 5 months",
    achievement: "Body Recomp Champion"
  },
  {
    id: "transform-2",
    name: "Priya Verma",
    result: "Lost 12kg in 3 months",
    achievement: "Elite Weight-Loss Graduate"
  }
];

export function Transformations() {
  return (
    <section id="transformations" className="py-24 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold uppercase tracking-tighter">TRANSFORMATION STORIES</h2>
          <p className="text-muted-foreground">Real people. Real effort. Real results at FitZone Elite.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {transformationStories.map((story) => {
            const img = PlaceHolderImages.find(p => p.id === story.id);
            return (
              <Card key={story.id} className="overflow-hidden bg-card border-white/5 group hover:border-primary/30 transition-all">
                <div className="grid lg:grid-cols-2">
                  <div className="relative aspect-[4/5] lg:aspect-auto">
                    <Image 
                      src={img?.imageUrl || ""} 
                      alt={story.name} 
                      fill 
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                  </div>
                  <CardContent className="p-8 flex flex-col justify-center space-y-6">
                    <Badge variant="outline" className="w-fit text-primary border-primary/20">SUCCESS STORY</Badge>
                    <div className="space-y-2">
                      <h3 className="text-3xl font-headline font-bold">{story.name}</h3>
                      <p className="text-accent text-xl font-bold uppercase tracking-widest">{story.result}</p>
                    </div>
                    <p className="text-muted-foreground italic">
                      "FitZone Elite changed my perception of training. The AI splits and expert coaching kept me accountable every single day."
                    </p>
                    <div className="pt-4 border-t border-white/5">
                      <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Achievement</p>
                      <p className="font-bold">{story.achievement}</p>
                    </div>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
