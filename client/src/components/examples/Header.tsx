import Header from '../Header';

export default function HeaderExample() {
  return (
    <Header
      cartItemCount={3}
      onCartClick={() => console.log('Cart clicked')}
      onAdminClick={() => console.log('Admin clicked')}
      onLogoClick={() => console.log('Logo clicked')}
      onCategoryClick={(category) => console.log('Category clicked:', category)}
    />
  );
}
