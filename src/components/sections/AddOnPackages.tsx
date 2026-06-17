
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { UserCheck, Utensils } from "lucide-react";

export function AddOnPackages() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">SPECIALIZED PROTOCOLS</h2>
          <p className="text-muted-foreground">Accelerate your results with dedicated expertise.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-card border-white/5 overflow-hidden group">
            <CardHeader className="p-10 pb-4">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <UserCheck className="w-8 h-8 text-primary" />
                </div>
                <Badge className="bg-primary/20 text-primary border-primary/30">PREMIUM SERVICE</Badge>
              </div>
              <CardTitle className="text-3xl font-headline">Personal Training</CardTitle>
              <CardDescription className="text-lg">One-on-one sessions with Elite Coaches.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0 space-y-8">
              <div className="space-y-2">
                <p className="text-4xl font-headline font-black">₹15,000 <span className="text-sm text-muted-foreground font-bold uppercase tracking-widest">/ 12 Sessions</span></p>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Custom Periodization Strategy</li>
                <li>• Form & Technique Optimization</li>
                <li>• Monthly Biometric Reporting</li>
                <li>• Priority Equipment Access</li>
              </ul>
              <Button className="w-full h-14 font-bold uppercase tracking-widest">ENQUIRE ABOUT PT</Button>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/5 overflow-hidden group">
            <CardHeader className="p-10 pb-4">
              <div className="flex justify-between items-start mb-6">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                  <Utensils className="w-8 h-8 text-accent" />
                </div>
                <Badge className="bg-accent/20 text-accent border-accent/30">NUTRITION SCIENCE</Badge>
              </div>
              <CardTitle className="text-3xl font-headline">Nutrition Coaching</CardTitle>
              <CardDescription className="text-lg">Precision fuel architecture for your biology.</CardDescription>
            </CardHeader>
            <CardContent className="p-10 pt-0 space-y-8">
              <div className="space-y-2">
                <p className="text-4xl font-headline font-black">₹4,999 <span className="text-sm text-muted-foreground font-bold uppercase tracking-widest">/ Month</span></p>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Macros & Micros Breakdown</li>
                <li>• Weekly Meal Blueprinting</li>
                <li>• Supplementation Advisory</li>
                <li>• Restaurant Survival Guides</li>
              </ul>
              <Button className="w-full h-14 font-bold uppercase tracking-widest bg-accent hover:bg-accent/90">START NUTRITION PLAN</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
