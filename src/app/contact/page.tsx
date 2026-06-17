
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Contact } from "@/components/sections/Contact";
import { ConsultationForm } from "@/components/sections/ConsultationForm";
import { ArrowLeft, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        
        <div className="grid lg:grid-cols-3 gap-12 mb-24">
          <div className="p-10 rounded-3xl bg-card border border-white/5 space-y-6 flex flex-col items-center text-center">
             <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
               <Phone className="w-8 h-8 text-primary" />
             </div>
             <h3 className="text-2xl font-headline font-bold uppercase">Phone</h3>
             <p className="text-muted-foreground">+91 9876543210</p>
             <Link href="tel:+919876543210" className="w-full">
               <Button className="w-full">Call Now</Button>
             </Link>
          </div>
          <div className="p-10 rounded-3xl bg-card border border-white/5 space-y-6 flex flex-col items-center text-center">
             <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center">
               <Mail className="w-8 h-8 text-accent" />
             </div>
             <h3 className="text-2xl font-headline font-bold uppercase">Email</h3>
             <p className="text-muted-foreground">info@fitzoneelite.com</p>
             <Link href="mailto:info@fitzoneelite.com" className="w-full">
               <Button variant="outline" className="w-full">Send Email</Button>
             </Link>
          </div>
          <div className="p-10 rounded-3xl bg-card border border-white/5 space-y-6 flex flex-col items-center text-center">
             <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center">
               <MessageCircle className="w-8 h-8 text-[#25D366]" />
             </div>
             <h3 className="text-2xl font-headline font-bold uppercase">WhatsApp</h3>
             <p className="text-muted-foreground">Chat with us 24/7</p>
             <Link href="https://wa.me/919876543210" className="w-full">
               <Button className="w-full bg-[#25D366] hover:bg-[#128C7E]">Chat Now</Button>
             </Link>
          </div>
        </div>

        <div className="flex items-center justify-center gap-8 mb-24 p-8 bg-secondary/20 rounded-3xl border border-white/5">
           <div className="flex items-center gap-4">
              <Clock className="w-6 h-6 text-primary" />
              <div>
                <p className="font-bold uppercase tracking-widest text-xs">Working Hours</p>
                <p className="text-2xl font-headline font-black">24/7 ACCESS</p>
              </div>
           </div>
           <div className="h-12 w-px bg-white/10" />
           <div className="text-center">
             <p className="text-4xl font-headline font-black text-primary">4.9</p>
             <p className="text-[10px] font-black uppercase tracking-widest">Google Rating</p>
           </div>
        </div>

        <ConsultationForm />
      </div>
      <Footer />
    </main>
  );
}
