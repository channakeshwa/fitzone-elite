
import Link from "next/link";
import { Dumbbell, Instagram, Youtube, Facebook, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="space-y-6 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary flex items-center justify-center rounded-lg">
                <Dumbbell className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-headline font-black tracking-tighter uppercase">
                FITZONE ELITE
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Premium 4-star fitness destination. Architecting transformations through science, technology, and elite coaching.
            </p>
            <div className="flex gap-4">
              <Button size="icon" variant="outline" className="rounded-full border-white/10 hover:border-primary transition-colors"><Instagram className="w-4 h-4" /></Button>
              <Button size="icon" variant="outline" className="rounded-full border-white/10 hover:border-primary transition-colors"><Youtube className="w-4 h-4" /></Button>
              <Button size="icon" variant="outline" className="rounded-full border-white/10 hover:border-primary transition-colors"><Facebook className="w-4 h-4" /></Button>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-sm uppercase tracking-[0.2em] text-foreground">Services</h4>
            <ul className="space-y-3">
              {[
                { name: "Fitness Assessment", href: "/assessment" },
                { name: "The Vault (Gallery)", href: "/#gallery" },
                { name: "Nutrition Plans", href: "/nutrition" },
                { name: "Trainers", href: "/trainers" },
                { name: "Support", href: "/contact" }
              ].map(item => (
                <li key={item.name}>
                  <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors text-sm flex items-center justify-between group">
                    {item.name} 
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-sm uppercase tracking-[0.2em] text-foreground">Company</h4>
            <ul className="space-y-3">
              {["About Us", "Privacy Policy", "Terms of Access", "Contact"].map(item => (
                <li key={item}><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="font-headline font-bold text-sm uppercase tracking-[0.2em] text-foreground">Stay Updated</h4>
            <p className="text-muted-foreground text-xs leading-relaxed">
              Join our newsletter for weekly training tips and early access to membership offers.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-card border border-white/5 rounded-lg px-4 py-2 text-[10px] w-full focus:outline-none focus:border-primary transition-colors uppercase font-bold"
              />
              <Button size="sm" className="font-black text-[10px] uppercase">JOIN</Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
          <span>© 2024 FITZONE ELITE PERFORMANCE GYM. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-8">
            <span className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-primary" />
              4.9 GOOGLE RATING
            </span>
            <span>EST. 2014</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
