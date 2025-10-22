import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import ShoppingCart from "@/components/ShoppingCart";
import heroImage from '@assets/generated_images/Hero_section_children_lifestyle_38973019.png';

interface StorePageProps {
  onAdminClick: () => void;
  onBannerClick: (bannerId: string) => void;
  initialCategorySlug?: string | null;
}

interface Product {
  id: string;
  name: string;
  price: string;
  imageUrl?: string;
  categoryId?: string;
  isActive: boolean;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  emoji?: string;
  color?: string;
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

interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  linkUrl?: string;
  isActive: boolean;
  displayOrder: number;
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export default function StorePage({ onAdminClick, onBannerClick, initialCategorySlug }: StorePageProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const { data: products } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["/api/categories"],
  });

  const { data: settings } = useQuery<SiteSettings>({
    queryKey: ["/api/settings"],
  });

  const { data: banners } = useQuery<Banner[]>({
    queryKey: ["/api/banners"],
    queryFn: async () => {
      const res = await fetch('/api/banners?active=true');
      if (!res.ok) throw new Error('Failed to fetch banners');
      return res.json();
    },
  });

  useEffect(() => {
    if (initialCategorySlug && categories) {
      const category = categories.find(c => c.slug === initialCategorySlug);
      if (category) {
        setSelectedCategory(category.id);
        setTimeout(() => {
          document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else if (initialCategorySlug === null && selectedCategory) {
      setSelectedCategory(null);
    }
  }, [initialCategorySlug, categories]);

  const activeProducts = products?.filter(p => p.isActive) || [];
  const filteredProducts = selectedCategory
    ? activeProducts.filter(p => p.categoryId === selectedCategory)
    : activeProducts;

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

  const sortedCategories = [...(categories || [])].sort((a, b) => a.displayOrder - b.displayOrder);

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onAdminClick={onAdminClick}
        onLogoClick={() => setSelectedCategory(null)}
        onCategoryClick={(categorySlug) => {
          const category = categories?.find(c => c.slug === categorySlug);
          if (category) {
            setSelectedCategory(category.id);
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
      />

      <main className="flex-1">
        <HeroSection
          imageSrc={heroImage}
          title={settings?.heroTitle || "Empório Baby Kids: Estilo e Amor"}
          subtitle={settings?.heroSubtitle || "Nova Coleção"}
          description={settings?.heroDescription || "🎀 Referência em moda infantil de 0 a 16 anos"}
          onViewCollection={() => {
            document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onWhatsApp={handleWhatsApp}
        />

        <section className="py-16 bg-background">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3" data-testid="text-categories-title">
                Categorias
              </h2>
              <p className="text-muted-foreground" data-testid="text-categories-description">
                Encontre a peça perfeita para seu pequeno
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {sortedCategories.map(category => (
                <CategoryCard
                  key={category.id}
                  emoji={category.emoji || "📦"}
                  title={category.name}
                  color={category.color || "bg-accent"}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        {banners && banners.length > 0 && (
          <section className="py-8">
            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
              <div className="grid gap-6 md:grid-cols-2">
                {banners.slice(0, 2).map(banner => (
                  <div
                    key={banner.id}
                    className="relative overflow-hidden rounded-lg cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => onBannerClick(banner.id)}
                    data-testid={`banner-${banner.id}`}
                  >
                    <img
                      src={banner.imageUrl}
                      alt={banner.title}
                      className="w-full h-64 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                      <h3 className="text-white text-2xl font-bold font-serif">
                        {banner.title}
                      </h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section id="products" className="py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3" data-testid="text-products-section-title">
                {selectedCategory 
                  ? categories?.find(c => c.id === selectedCategory)?.name || 'Produtos'
                  : 'Nossos Queridinhos'}
              </h2>
              <p className="text-muted-foreground" data-testid="text-products-section-description">
                Peças especiais que fazem sucesso
              </p>
              {selectedCategory && (
                <button
                  onClick={() => setSelectedCategory(null)}
                  className="mt-4 text-primary hover:underline"
                  data-testid="button-clear-filter"
                >
                  Ver todos os produtos
                </button>
              )}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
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
                <p className="text-muted-foreground">
                  {selectedCategory 
                    ? "Nenhum produto nesta categoria ainda."
                    : "Nenhum produto disponível no momento."}
                </p>
              </div>
            )}
          </div>
        </section>

        <Footer onWhatsApp={handleWhatsApp} onAdminClick={onAdminClick} />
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
