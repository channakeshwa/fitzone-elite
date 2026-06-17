
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Gallery } from "@/components/sections/Gallery";
import { EquipmentBrands } from "@/components/sections/EquipmentBrands";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function EquipmentPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter">The Arsenal</h1>
          <p className="text-muted-foreground text-xl max-w-2xl mx-auto mt-4">
            World-class facility featuring top-tier equipment from Life Fitness, Hammer Strength, and more.
          </p>
        </div>
        <EquipmentBrands />
        <Gallery />
      </div>
      <Footer />
    </main>
  );
}
