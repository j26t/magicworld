import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

interface CategoryCardProps {
  title: string;
  description: string;
  image: string;
  color: "food" | "items" | "services";
  count: number;
  className?: string;
  style?: React.CSSProperties;
}

const CategoryCard = ({ title, description, image, color, count, className, style }: CategoryCardProps) => {
  const { t } = useTranslation();

  return (
    <Card className={cn("group cursor-pointer overflow-hidden bg-gradient-card shadow-card hover:shadow-premium transition-all duration-300 hover:scale-105", className)} style={style}>
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-xl font-bold mb-1">{title}</h3>
          <p className="text-white/90 text-sm">{count} {t('categories.listings')}</p>
        </div>
      </div>

      <CardContent className="p-6">
        <p className="text-muted-foreground mb-4">{description}</p>
        <Button variant={color}>
          Browse {title}
        </Button>
      </CardContent>
    </Card>
  );
};

export default CategoryCard;