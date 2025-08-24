import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";
import { Star, ArrowLeft, Heart, Share2, Minus, Plus } from "lucide-react";

export default function ProductDetail() {
  const { id } = useParams();
  const { toast } = useToast();
  const { addToCart, isAddingToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { data: product, isLoading } = useQuery({
    queryKey: [`/api/products/${id}`],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-gray-200 dark:bg-slate-700 rounded-2xl h-96"></div>
              <div className="space-y-4">
                <div className="bg-gray-200 dark:bg-slate-700 h-8 rounded w-3/4"></div>
                <div className="bg-gray-200 dark:bg-slate-700 h-6 rounded w-1/2"></div>
                <div className="bg-gray-200 dark:bg-slate-700 h-20 rounded"></div>
                <div className="bg-gray-200 dark:bg-slate-700 h-12 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white dark:bg-slate-900">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
            <Link href="/products">
              <Button data-testid="button-back-to-products">Back to Products</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const displayPrice = product.salePrice || product.price;
  const originalPrice = product.salePrice ? product.price : null;
  const isOnSale = !!product.salePrice;
  const discount = isOnSale ? Math.round((1 - parseFloat(product.salePrice) / parseFloat(product.price)) * 100) : 0;

  const images = product.images || [product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600"];

  const handleAddToCart = () => {
    addToCart({ productId: product.id, quantity });
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart`,
    });
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link href="/products">
            <Button variant="ghost" className="mb-4 -ml-4" data-testid="button-back">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Products
            </Button>
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-2xl bg-gray-100 dark:bg-slate-800">
              <img 
                src={images[selectedImage]} 
                alt={product.name} 
                className="w-full h-96 object-cover"
                data-testid="img-product-main"
              />
              {isOnSale && (
                <Badge className="absolute top-4 left-4 bg-red-500 text-white">
                  {discount}% OFF
                </Badge>
              )}
            </div>
            
            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((image: string, index: number) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative overflow-hidden rounded-lg bg-gray-100 dark:bg-slate-800 aspect-square ${
                      selectedImage === index ? 'ring-2 ring-blue-600' : ''
                    }`}
                    data-testid={`button-image-${index}`}
                  >
                    <img 
                      src={image} 
                      alt={`${product.name} ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4" data-testid="text-product-name">
                {product.name}
              </h1>
              
              {product.rating && (
                <div className="flex items-center space-x-4 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(parseFloat(product.rating))
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                    <span className="text-sm text-gray-600 dark:text-gray-300 ml-2" data-testid="text-product-rating">
                      {product.rating} ({product.reviewCount || 0} reviews)
                    </span>
                  </div>
                </div>
              )}
              
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-3xl font-bold text-gray-900 dark:text-white" data-testid="text-product-price">
                  ${displayPrice}
                </span>
                {originalPrice && (
                  <>
                    <span className="text-xl text-gray-500 line-through" data-testid="text-product-original-price">
                      ${originalPrice}
                    </span>
                    <Badge variant="destructive">
                      {discount}% OFF
                    </Badge>
                  </>
                )}
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Description</h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed" data-testid="text-product-description">
                {product.description}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Quantity</h4>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    data-testid="button-decrease-quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="font-medium text-lg px-4" data-testid="text-quantity">{quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={increaseQuantity}
                    data-testid="button-increase-quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <Button 
                size="lg" 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                onClick={handleAddToCart}
                disabled={isAddingToCart}
                data-testid="button-add-to-cart"
              >
                {isAddingToCart ? "Adding to Cart..." : `Add ${quantity} to Cart`}
              </Button>
              
              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1" data-testid="button-add-to-wishlist">
                  <Heart className="h-4 w-4 mr-2" />
                  Add to Wishlist
                </Button>
                <Button variant="outline" className="flex-1" data-testid="button-share">
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Stock Status */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-300">Stock Status:</span>
                  <Badge variant={product.stock > 0 ? "default" : "destructive"} data-testid="badge-stock-status">
                    {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
