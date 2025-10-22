import { useQuery } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ShoppingCart from "@/components/ShoppingCart";
import { useState } from "react";

interface PromotionPageProps {
  bannerId: string;
  onBack: (categorySlug?: string) => void;
  onAdminClick: () => void;
}

interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl?: string;
  categoryId?: string;
  isActive: boolean;
}

interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string;
  isActive: boolean;
  displayOrder: number;
}

interface SiteSettings {
  storeName: string;
  logoUrl?: string;
  whatsappNumber?: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function PromotionPage({ bannerId, onBack, onAdminClick }: PromotionPageProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const { data: banner } = useQuery<Banner>({
    queryKey: ["/api/banners", bannerId],
    queryFn: async () => {
      const res = await fetch(`/api/banners/${bannerId}`);
      if (!res.ok) throw new Error('Failed to fetch banner');
      return res.json();
    },
  });

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/banners", bannerId, "products"],
    queryFn: async () => {
      const res = await fetch(`/api/banners/${bannerId}/products`);
      if (!res.ok) throw new Error('Failed to fetch products');
      return res.json();
    },
  });

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/settings"],
  });

  const handleAddToCart = (productId: string) => {
    const product = products?.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cartItems.find(item => item.id === productId);
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, {
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        quantity: 1,
        image: product.imageUrl || '',
      }]);
    }
  };

  const handleUpdateQuantity = (id: string, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    const whatsappNumber = settings?.whatsappNumber || '5511999999999';
    const items = cartItems.map(item =>
      `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    const message = `🛍️ *Novo Pedido - ${settings?.storeName || 'Empório Baby Kids'}*\n\n${items}\n\n💰 *Total: R$ ${total.toFixed(2)}*\n\n📦 Por favor, informe:\n- Endereço de entrega\n- Forma de pagamento`;
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleWhatsApp = () => {
    const whatsappNumber = settings?.whatsappNumber || '5511999999999';
    window.open(`https://wa.me/${whatsappNumber}?text=Olá! Gostaria de saber mais sobre os produtos.`, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onAdminClick={() => {
          onAdminClick();
          window.history.pushState({}, '', '/admin9');
        }}
        onLogoClick={() => onBack()}
        onCategoryClick={(categorySlug) => onBack(categorySlug)}
      />

      <main className="flex-1">
        {banner?.imageUrl && (
          <div className="relative w-full h-64 md:h-96 overflow-hidden">
            <img
              src={banner.imageUrl}
              alt={banner.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <h1 className="text-white text-3xl md:text-5xl font-bold font-serif">
                {banner.title}
              </h1>
            </div>
          </div>
        )}

        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <Button
                variant="ghost"
                onClick={() => onBack()}
                data-testid="button-back-to-store"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Voltar para Loja
              </Button>
            </div>

            <div className="mb-8">
              <h2 className="text-2xl md:text-3xl font-bold font-serif mb-3" data-testid="text-promotion-title">
                Produtos em Promoção
              </h2>
              <p className="text-muted-foreground" data-testid="text-promotion-description">
                {products?.length || 0} {products?.length === 1 ? 'produto disponível' : 'produtos disponíveis'}
              </p>
            </div>

            {products && products.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(product => (
                  <ProductCard
                    key={product.id}
                    id={parseInt(product.id.substring(0, 8), 16)}
                    name={product.name}
                    price={parseFloat(product.price)}
                    image={product.imageUrl || ''}
                    onAddToCart={() => handleAddToCart(product.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground" data-testid="text-no-products">
                  Nenhum produto disponível nesta promoção no momento.
                </p>
              </div>
            )}
          </div>
        </section>

        <Footer onWhatsApp={handleWhatsApp} />
      </main>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems.map(item => ({
          ...item,
          id: parseInt(item.id.substring(0, 8), 16),
        }))}
        onUpdateQuantity={(id, quantity) => {
          const stringId = cartItems.find(item => parseInt(item.id.substring(0, 8), 16) === id)?.id;
          if (stringId) handleUpdateQuantity(stringId, quantity);
        }}
        onRemoveItem={(id) => {
          const stringId = cartItems.find(item => parseInt(item.id.substring(0, 8), 16) === id)?.id;
          if (stringId) handleRemoveItem(stringId);
        }}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
