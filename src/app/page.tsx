import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { AIWorkoutGenerator } from "@/components/sections/AIWorkoutGenerator";
import { BMICalculator } from "@/components/sections/BMICalculator";
import { MembershipPlans } from "@/components/sections/MembershipPlans";
import { Trainers } from "@/components/sections/Trainers";
import { Gallery } from "@/components/sections/Gallery";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <AIWorkoutGenerator />
      <BMICalculator />
      <MembershipPlans />
      <Trainers />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}