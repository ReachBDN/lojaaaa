import { Button } from "@/components/ui/button";
import { ShoppingBag, MessageCircle } from "lucide-react";

interface HeroSectionProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  description: string;
  onViewCollection: () => void;
  onWhatsApp: () => void;
}

export default function HeroSection({
  imageSrc,
  title,
  subtitle,
  description,
  onViewCollection,
  onWhatsApp,
}: HeroSectionProps) {
  return (
    <div className="relative min-h-[500px] md:min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageSrc})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-20 text-white">
        <div className="max-w-2xl">
          <p className="text-sm md:text-base font-medium mb-4 text-white/90" data-testid="text-hero-badge">
            {subtitle}
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-serif" data-testid="text-hero-title">
            {title}
          </h1>
          <p className="text-lg md:text-xl mb-8 text-white/90" data-testid="text-hero-description">
            {description}
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg"
              variant="default"
              onClick={onViewCollection}
              className="bg-primary hover:bg-primary text-primary-foreground border border-primary-border"
              data-testid="button-view-collection"
            >
              <ShoppingBag className="mr-2 h-5 w-5" />
              Ver Coleção
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={onWhatsApp}
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
              data-testid="button-whatsapp-hero"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
