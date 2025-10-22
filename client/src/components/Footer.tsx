import { MessageCircle, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

interface FooterProps {
  onWhatsApp: () => void;
}

export default function Footer({ onWhatsApp }: FooterProps) {
  return (
    <footer className="bg-muted border-t">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full">
            <Package className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl md:text-3xl font-bold font-serif" data-testid="text-footer-title">
            📦 Enviamos para Todo Brasil!
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-footer-description">
            Atendimento personalizado e entrega rápida. Fale conosco no WhatsApp e finalize sua compra com toda segurança!
          </p>
          <Button
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white"
            onClick={onWhatsApp}
            data-testid="button-whatsapp-footer"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Finalizar no WhatsApp
          </Button>
        </div>
      </div>
      
      <div className="border-t">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-6">
          <p className="text-center text-sm text-muted-foreground" data-testid="text-copyright">
            © 2025 Empório Baby Kids. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
