import { Button } from "@/components/ui/button";
import { ShoppingCart, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onAdminClick: () => void;
  onLogoClick: () => void;
  onCategoryClick: (category: string) => void;
}

export default function Header({ 
  cartItemCount, 
  onCartClick, 
  onAdminClick, 
  onLogoClick,
  onCategoryClick 
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <button 
            onClick={onLogoClick}
            className="text-xl md:text-2xl font-bold text-primary font-serif hover-elevate active-elevate-2 px-2 py-1 rounded-md"
            data-testid="button-logo"
          >
            Empório Baby Kids
          </button>
          
          <nav className="hidden md:flex items-center gap-6">
            <button 
              onClick={() => onCategoryClick('meninas')}
              className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md"
              data-testid="link-meninas"
            >
              Meninas
            </button>
            <button 
              onClick={() => onCategoryClick('meninos')}
              className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md"
              data-testid="link-meninos"
            >
              Meninos
            </button>
            <button 
              onClick={() => onCategoryClick('bebes')}
              className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md"
              data-testid="link-bebes"
            >
              Bebês
            </button>
            <button 
              onClick={() => onCategoryClick('acessorios')}
              className="text-sm font-medium hover-elevate active-elevate-2 px-3 py-2 rounded-md"
              data-testid="link-acessorios"
            >
              Acessórios
            </button>
          </nav>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              onClick={onAdminClick}
              data-testid="button-admin"
              className="hidden md:flex"
            >
              <User className="mr-2 h-4 w-4" />
              Admin
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onAdminClick}
              data-testid="button-admin-mobile"
              className="md:hidden"
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onCartClick}
              className="relative"
              data-testid="button-cart"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge 
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-xs"
                  data-testid="badge-cart-count"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
