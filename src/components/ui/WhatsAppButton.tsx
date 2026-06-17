import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-8 right-8 z-50">
      <Button 
        size="icon" 
        className="h-16 w-16 rounded-full bg-[#25D366] hover:bg-[#128C7E] shadow-2xl shadow-[#25D366]/20 transition-all hover:scale-110 active:scale-95 group"
      >
        <MessageCircle className="w-8 h-8 text-white fill-white/10 group-hover:scale-110 transition-transform" />
        <span className="sr-only">Contact via WhatsApp</span>
        <div className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-black px-2 py-1 rounded-full border-2 border-background animate-bounce">
          ENQUIRE
        </div>
      </Button>
    </div>
  );
}