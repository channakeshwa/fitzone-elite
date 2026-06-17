
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Transformations } from "@/components/sections/Transformations";
import { ArrowLeft, Trophy, Star, Users } from "lucide-react";
import Link from "next/link";

export default function SuccessStoriesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter">The Hall of Fame</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real people. Real effort. Real results. Witness the evolution of our members.
          </p>
          <div className="flex justify-center gap-12 pt-8">
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-primary">5000+</p>
              <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Successful Members</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-headline font-bold text-accent">10+</p>
              <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground">Years of Excellence</p>
            </div>
          </div>
        </div>
        <Transformations />
      </div>
      <Footer />
    </main>
  );
}
