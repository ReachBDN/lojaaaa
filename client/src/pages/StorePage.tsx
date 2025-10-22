import { useState } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import ShoppingCart from "@/components/ShoppingCart";
import heroImage from '@assets/generated_images/Hero_section_children_lifestyle_38973019.png';
import product1 from '@assets/generated_images/Pink_girl_dress_product_e4317f2c.png';
import product2 from '@assets/generated_images/Yellow_baby_romper_product_03750ccf.png';
import product3 from '@assets/generated_images/Blue_boy_shirt_product_67220072.png';
import product4 from '@assets/generated_images/Mint_green_dress_product_6d8aabd3.png';
import product5 from '@assets/generated_images/Peach_shorts_product_68a2e95f.png';
import product6 from '@assets/generated_images/Pink_bow_accessory_product_5b6d32a3.png';

interface StorePageProps {
  onAdminClick: () => void;
}

// TODO: remove mock functionality - replace with real data from backend
const mockProducts = [
  { id: 1, name: 'Vestido Rosa com Babados', price: 89.90, image: product1, category: 'meninas' },
  { id: 2, name: 'Macacão Amarelo Bebê', price: 65.00, image: product2, category: 'bebes' },
  { id: 3, name: 'Camiseta Azul Menino', price: 45.90, image: product3, category: 'meninos' },
  { id: 4, name: 'Vestido Verde Menta', price: 95.00, image: product4, category: 'meninas' },
  { id: 5, name: 'Shorts Pêssego', price: 55.00, image: product5, category: 'meninos' },
  { id: 6, name: 'Laço Rosa Bebê', price: 25.00, image: product6, category: 'acessorios' },
];

export default function StorePage({ onAdminClick }: StorePageProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  // TODO: remove mock functionality - replace with real cart state management
  const [cartItems, setCartItems] = useState<Array<{
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }>>([]);

  const filteredProducts = selectedCategory
    ? mockProducts.filter(p => p.category === selectedCategory)
    : mockProducts;

  const handleAddToCart = (productId: number) => {
    const product = mockProducts.find(p => p.id === productId);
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
        price: product.price,
        quantity: 1,
        image: product.image,
      }]);
    }
  };

  const handleUpdateQuantity = (id: number, quantity: number) => {
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity } : item
    ));
  };

  const handleRemoveItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    // TODO: remove mock functionality - implement real WhatsApp integration
    const items = cartItems.map(item =>
      `${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}`
    ).join('\n');
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    
    const message = `🛍️ *Novo Pedido - Empório Baby Kids*\n\n${items}\n\n💰 *Total: R$ ${total.toFixed(2)}*\n\n📦 Por favor, informe:\n- Endereço de entrega\n- Forma de pagamento`;
    
    const whatsappUrl = `https://wa.me/5511999999999?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleWhatsApp = () => {
    // TODO: remove mock functionality - update with real WhatsApp number
    window.open('https://wa.me/5511999999999?text=Olá! Gostaria de saber mais sobre os produtos.', '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        onAdminClick={onAdminClick}
        onLogoClick={() => setSelectedCategory(null)}
        onCategoryClick={setSelectedCategory}
      />

      <main className="flex-1">
        <HeroSection
          imageSrc={heroImage}
          title="Empório Baby Kids: Estilo e Amor"
          subtitle="Nova Coleção"
          description="🎀 Referência em moda infantil de 0 a 16 anos • 💝 Vista seu filho(a) com estilo, conforto e amor"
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
              <CategoryCard
                emoji="👧"
                title="Meninas"
                color="bg-pink-100"
                onClick={() => {
                  setSelectedCategory('meninas');
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
              <CategoryCard
                emoji="👦"
                title="Meninos"
                color="bg-blue-100"
                onClick={() => {
                  setSelectedCategory('meninos');
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
              <CategoryCard
                emoji="👶"
                title="Bebês"
                color="bg-yellow-100"
                onClick={() => {
                  setSelectedCategory('bebes');
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
              <CategoryCard
                emoji="🎀"
                title="Acessórios"
                color="bg-purple-100"
                onClick={() => {
                  setSelectedCategory('acessorios');
                  document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            </div>
          </div>
        </section>

        <section id="products" className="py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-serif mb-3" data-testid="text-products-section-title">
                {selectedCategory ? `Produtos - ${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}` : 'Nossos Queridinhos'}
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

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          </div>
        </section>

        <Footer onWhatsApp={handleWhatsApp} />
      </main>

      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
