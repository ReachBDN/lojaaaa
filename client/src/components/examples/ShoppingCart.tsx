import { useState } from 'react';
import ShoppingCart from '../ShoppingCart';
import { Button } from '@/components/ui/button';
import product1 from '@assets/generated_images/Pink_girl_dress_product_e4317f2c.png';
import product2 from '@assets/generated_images/Yellow_baby_romper_product_03750ccf.png';

export default function ShoppingCartExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [items, setItems] = useState([
    { id: 1, name: 'Vestido Rosa com Babados', price: 89.90, quantity: 2, image: product1 },
    { id: 2, name: 'Macacão Amarelo Bebê', price: 65.00, quantity: 1, image: product2 },
  ]);

  return (
    <div className="p-8">
      <Button onClick={() => setIsOpen(true)} data-testid="button-open-cart">
        Abrir Carrinho ({items.length} itens)
      </Button>
      <ShoppingCart
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        items={items}
        onUpdateQuantity={(id, quantity) => {
          setItems(items.map(item => item.id === id ? { ...item, quantity } : item));
        }}
        onRemoveItem={(id) => {
          setItems(items.filter(item => item.id !== id));
        }}
        onCheckout={() => console.log('Checkout clicked')}
      />
    </div>
  );
}
