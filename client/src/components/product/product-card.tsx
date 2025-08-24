import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { Star, Heart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  salePrice?: string;
  imageUrl?: string;
  rating?: string;
  reviewCount?: number;
  isFeatured?: boolean;
}

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, isAddingToCart } = useCart();

  const displayPrice = product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const isOnSale = !!product.salePrice;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart({ productId: product.id, quantity: 1 });
  };

  return (
    <Card className="group bg-white dark:bg-slate-900 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-slate-700">
      <Link href={`/products/${product.id}`}>
        <div className="relative overflow-hidden rounded-t-xl cursor-pointer">
          <img 
            src={product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"} 
            alt={product.name} 
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" 
          />
          <button className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-slate-800/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <Heart className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>
          {isOnSale && (
            <Badge className="absolute top-3 left-3 bg-red-500 text-white">
              Sale
            </Badge>
          )}
          {product.isFeatured && (
            <Badge className="absolute top-3 left-3 bg-green-500 text-white">
              Featured
            </Badge>
          )}
        </div>
      </Link>
      
      <CardContent className="p-4">
        <Link href={`/products/${product.id}`}>
          <div className="cursor-pointer">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2 hover:text-blue-600 dark:hover:text-blue-400 transition-colors" data-testid={`text-product-name-${product.id}`}>
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 line-clamp-2" data-testid={`text-product-description-${product.id}`}>
              {product.description}
            </p>
          </div>
        </Link>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900 dark:text-white" data-testid={`text-product-price-${product.id}`}>
              ${displayPrice}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through" data-testid={`text-product-original-price-${product.id}`}>
                ${originalPrice}
              </span>
            )}
          </div>
          {product.rating && (
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600 dark:text-gray-300" data-testid={`text-product-rating-${product.id}`}>
                {product.rating}
              </span>
              {product.reviewCount && (
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}
        </div>
        
        <Button 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-colors"
          onClick={handleAddToCart}
          disabled={isAddingToCart}
          data-testid={`button-add-to-cart-${product.id}`}
        >
          {isAddingToCart ? "Adding..." : "Add to Cart"}
        </Button>
      </CardContent>
    </Card>
  );
}
