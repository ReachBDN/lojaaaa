import { MessageCircle, ShieldCheck, Heart, Truck, HeadphonesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface FooterProps {
  onWhatsApp: () => void;
  onAdminClick?: () => void;
}

export default function Footer({ onWhatsApp, onAdminClick }: FooterProps) {
  return (
    <footer className="bg-muted border-t">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="text-center space-y-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold font-serif mb-3" data-testid="text-footer-title">
              Por que comprar na nossa loja?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" data-testid="text-footer-description">
              Qualidade, carinho e dedicação em cada peça
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <Card className="p-6 text-center overflow-visible">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <ShieldCheck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Qualidade Garantida</h3>
              <p className="text-sm text-muted-foreground">
                Roupas selecionadas com cuidado e qualidade superior
              </p>
            </Card>

            <Card className="p-6 text-center overflow-visible">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <Heart className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Feito com Amor</h3>
              <p className="text-sm text-muted-foreground">
                Cada peça é escolhida pensando no conforto do seu pequeno
              </p>
            </Card>

            <Card className="p-6 text-center overflow-visible">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Entrega Rápida</h3>
              <p className="text-sm text-muted-foreground">
                Enviamos para todo Brasil com agilidade e segurança
              </p>
            </Card>

            <Card className="p-6 text-center overflow-visible">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <HeadphonesIcon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Atendimento VIP</h3>
              <p className="text-sm text-muted-foreground">
                Suporte personalizado via WhatsApp para você
              </p>
            </Card>
          </div>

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
            © 2025{" "}
            <button
              onClick={onAdminClick}
              className="hover:text-foreground transition-colors"
              data-testid="button-admin-footer"
            >
              Empório Baby Kids
            </button>
            . Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
