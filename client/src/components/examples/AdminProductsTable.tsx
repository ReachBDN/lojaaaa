import AdminProductsTable from '../AdminProductsTable';
import product1 from '@assets/generated_images/Pink_girl_dress_product_e4317f2c.png';
import product2 from '@assets/generated_images/Yellow_baby_romper_product_03750ccf.png';
import product3 from '@assets/generated_images/Blue_boy_shirt_product_67220072.png';

export default function AdminProductsTableExample() {
  const products = [
    { id: 1, name: 'Vestido Rosa com Babados', category: 'Meninas', price: 89.90, image: product1 },
    { id: 2, name: 'Macacão Amarelo Bebê', category: 'Bebês', price: 65.00, image: product2 },
    { id: 3, name: 'Camiseta Azul Menino', category: 'Meninos', price: 45.90, image: product3 },
  ];

  return (
    <div className="p-8">
      <AdminProductsTable
        products={products}
        onEdit={(id) => console.log('Edit product:', id)}
        onDelete={(id) => console.log('Delete product:', id)}
        onAdd={() => console.log('Add new product')}
      />
    </div>
  );
}
