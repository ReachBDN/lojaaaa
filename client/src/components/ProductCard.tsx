import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: number;
  name: string;
  price: number;
  image: string;
  onAddToCart: (productId: number) => void;
}

export default function ProductCard({ id, name, price, image, onAddToCart }: ProductCardProps) {
  return (
    <Card className="overflow-visible group" data-testid={`card-product-${id}`}>
      <div className="aspect-square overflow-hidden bg-muted rounded-t-lg">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-lg font-serif line-clamp-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <p className="text-2xl font-bold text-primary font-serif" data-testid={`text-product-price-${id}`}>
          R$ {price.toFixed(2)}
        </p>
        <Button
          className="w-full"
          variant="default"
          onClick={() => onAddToCart(id)}
          data-testid={`button-add-cart-${id}`}
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Adicionar ao Carrinho
        </Button>
      </div>
    </Card>
  );
}
