
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Trainers } from "@/components/sections/Trainers";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TrainersPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase tracking-tighter">Elite Coaching Cohort</h1>
          <p className="text-muted-foreground text-xl max-w-2xl mt-4">
            Meet the professionals behind the transformations. Our coaches are industry veterans dedicated to your success.
          </p>
        </div>
        <Trainers />
      </div>
      <Footer />
    </main>
  );
}
