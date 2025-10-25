import { Link } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group">
      <Link href={`/product/${product.id}`}>
        <a data-testid={`card-product-${product.id}`}>
          <div className="aspect-[4/3] overflow-hidden bg-muted">
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              data-testid={`img-product-${product.id}`}
            />
          </div>
          <div className="p-6 space-y-4">
            <div className="space-y-2">
              <h3
                className="text-xl font-serif font-medium text-foreground"
                data-testid={`text-product-name-${product.id}`}
              >
                {product.name}
              </h3>
              <p
                className="text-sm text-muted-foreground leading-relaxed"
                data-testid={`text-product-tagline-${product.id}`}
              >
                {product.tagline}
              </p>
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-lg font-medium text-foreground" data-testid={`text-product-price-${product.id}`}>
                {product.price}
              </span>
              <Button
                variant="outline"
                size="sm"
                data-testid={`button-view-product-${product.id}`}
              >
                View Details
              </Button>
            </div>
          </div>
        </a>
      </Link>
    </Card>
  );
}
