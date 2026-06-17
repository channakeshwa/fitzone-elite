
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
import { Transformations } from "@/components/sections/Transformations";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { EquipmentBrands } from "@/components/sections/EquipmentBrands";
import { AddOnPackages } from "@/components/sections/AddOnPackages";
import { ConsultationForm } from "@/components/sections/ConsultationForm";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <EquipmentBrands />
      <WhyChooseUs />
      <AIWorkoutGenerator />
      <MembershipPlans />
      <AddOnPackages />
      <Transformations />
      <BMICalculator />
      <Trainers />
      <ConsultationForm />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
