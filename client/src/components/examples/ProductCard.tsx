import ProductCard from '../ProductCard';
import product1 from '@assets/generated_images/Pink_girl_dress_product_e4317f2c.png';
import product2 from '@assets/generated_images/Yellow_baby_romper_product_03750ccf.png';
import product3 from '@assets/generated_images/Blue_boy_shirt_product_67220072.png';
import product4 from '@assets/generated_images/Mint_green_dress_product_6d8aabd3.png';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 max-w-7xl mx-auto">
      <ProductCard
        id={1}
        name="Vestido Rosa com Babados"
        price={89.90}
        image={product1}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id={2}
        name="Macacão Amarelo Bebê"
        price={65.00}
        image={product2}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id={3}
        name="Camiseta Azul Menino"
        price={45.90}
        image={product3}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
      <ProductCard
        id={4}
        name="Vestido Verde Menta"
        price={95.00}
        image={product4}
        onAddToCart={(id) => console.log('Added to cart:', id)}
      />
    </div>
  );
}
