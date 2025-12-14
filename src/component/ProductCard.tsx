// Magic World - Updated Product Card (Option 2: Modern Marketplace Style)

import React from "react"; import { Card, CardContent } from "@/components/ui/card"; import { Badge } from "@/components/ui/badge"; import { Star } from "lucide-react";

interface ProductCardProps { title: string; price: number; image: string; category: string; rating?: number; onClick: () => void; }

export default function ProductCard({ title, price, image, category, rating = 0, onClick, }: ProductCardProps) {
  return (<Card
    onClick={onClick}
    className="cursor-pointer overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all bg-gradient-to-b from-white/10 to-white/5 backdrop-blur-md border border-white/10"
  > <div className="relative w-full h-56 overflow-hidden"> <img
    src={image}
    alt={title}
    className="w-full h-full object-cover rounded-t-2xl"
  /> <div className="absolute top-2 left-2"> <Badge className="bg-primary/80 text-white px-3 py-1 rounded-full backdrop-blur-sm text-xs"> {category} </Badge> </div> </div>

    <CardContent className="p-4 space-y-3">
      <h3 className="text-lg font-semibold leading-tight">{title}</h3>

      <div className="flex items-center gap-1 text-sm">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-4 w-4 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
              }`}
          />
        ))}
        <span className="text-xs text-muted-foreground ml-1">
          {rating.toFixed(1)}
        </span>
      </div>

      <div className="text-xl font-bold text-primary">${price}</div>
    </CardContent>
  </Card>

  );
}