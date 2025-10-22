import CategoryCard from '../CategoryCard';

export default function CategoryCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 max-w-7xl mx-auto">
      <CategoryCard
        emoji="👧"
        title="Meninas"
        color="bg-pink-100"
        onClick={() => console.log('Meninas clicked')}
      />
      <CategoryCard
        emoji="👦"
        title="Meninos"
        color="bg-blue-100"
        onClick={() => console.log('Meninos clicked')}
      />
      <CategoryCard
        emoji="👶"
        title="Bebês"
        color="bg-yellow-100"
        onClick={() => console.log('Bebês clicked')}
      />
      <CategoryCard
        emoji="🎀"
        title="Acessórios"
        color="bg-purple-100"
        onClick={() => console.log('Acessórios clicked')}
      />
    </div>
  );
}
