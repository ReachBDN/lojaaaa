import { Card } from "@/components/ui/card";

interface CategoryCardProps {
  emoji: string;
  title: string;
  onClick: () => void;
  color?: string;
}

export default function CategoryCard({ emoji, title, onClick, color = "bg-accent" }: CategoryCardProps) {
  return (
    <Card
      onClick={onClick}
      className={`${color} border-none cursor-pointer transition-all hover-elevate active-elevate-2 overflow-visible`}
      data-testid={`card-category-${title.toLowerCase()}`}
    >
      <div className="p-8 flex flex-col items-center justify-center text-center min-h-[180px]">
        <div className="text-5xl mb-4" data-testid={`emoji-${title.toLowerCase()}`}>
          {emoji}
        </div>
        <h3 className="text-xl font-semibold font-serif" data-testid={`text-category-${title.toLowerCase()}`}>
          {title}
        </h3>
      </div>
    </Card>
  );
}
