import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useCart } from "@/hooks/use-cart";
import { useQuery } from "@tanstack/react-query";
import { Minus, Plus, Trash2, ShoppingBag, X } from "lucide-react";

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartSidebar({ isOpen, onClose }: CartSidebarProps) {
  const { cartItems, updateCart, removeFromCart, isUpdatingCart, isRemovingFromCart } = useCart();

  // Get product details for cart items
  const { data: products = [] } = useQuery({
    queryKey: ["/api/products"],
  });

  const cartWithProducts = cartItems.map((item: any) => {
    const product = products.find((p: any) => p.id === item.productId);
    return {
      ...item,
      product,
    };
  }).filter((item: any) => item.product);

  const subtotal = cartWithProducts.reduce((total: number, item: any) => {
    const price = parseFloat(item.product.salePrice || item.product.price);
    return total + (price * item.quantity);
  }, 0);

  const tax = subtotal * 0.08; // 8% tax
  const shipping = subtotal > 50 ? 0 : 15; // Free shipping over $50
  const total = subtotal + tax + shipping;

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(itemId);
    } else {
      updateCart({ id: itemId, quantity: newQuantity });
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-96 sm:max-w-96">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            <span>Shopping Cart</span>
            <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-cart">
              <X className="h-4 w-4" />
            </Button>
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col h-full">
          {cartWithProducts.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingBag className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 dark:text-gray-400 mb-4">Your cart is empty</p>
                <Link href="/products">
                  <Button onClick={onClose} data-testid="button-start-shopping">
                    Start Shopping
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <>
              <ScrollArea className="flex-1 pr-4 -mr-4">
                <div className="space-y-4 py-4">
                  {cartWithProducts.map((item: any) => (
                    <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-slate-800 rounded-lg">
                      <img 
                        src={item.product.imageUrl || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"} 
                        alt={item.product.name} 
                        className="w-14 h-14 object-cover rounded"
                        data-testid={`img-cart-sidebar-item-${item.id}`}
                      />
                      
                      <div className="flex-1 min-w-0">
                        <Link href={`/products/${item.product.id}`} onClick={onClose}>
                          <h4 className="font-medium text-sm text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate" data-testid={`text-cart-sidebar-item-name-${item.id}`}>
                            {item.product.name}
                          </h4>
                        </Link>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                          ${item.product.salePrice || item.product.price} each
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                              disabled={isUpdatingCart}
                              data-testid={`button-sidebar-decrease-${item.id}`}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="text-sm font-medium px-2" data-testid={`text-sidebar-quantity-${item.id}`}>
                              {item.quantity}
                            </span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-6 w-6"
                              onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                              disabled={isUpdatingCart}
                              data-testid={`button-sidebar-increase-${item.id}`}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <span className="text-sm font-semibold text-gray-900 dark:text-white" data-testid={`text-sidebar-item-total-${item.id}`}>
                              ${(parseFloat(item.product.salePrice || item.product.price) * item.quantity).toFixed(2)}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 text-red-500 hover:text-red-700"
                              onClick={() => removeFromCart(item.id)}
                              disabled={isRemovingFromCart}
                              data-testid={`button-sidebar-remove-${item.id}`}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <div className="border-t border-gray-200 dark:border-slate-700 pt-4 mt-4">
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                    <span className="text-gray-900 dark:text-white" data-testid="text-sidebar-subtotal">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Tax</span>
                    <span className="text-gray-900 dark:text-white" data-testid="text-sidebar-tax">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                    <span className="text-gray-900 dark:text-white" data-testid="text-sidebar-shipping">
                      {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping === 0 && (
                    <p className="text-xs text-green-600 dark:text-green-400">
                      🎉 Free shipping!
                    </p>
                  )}
                  <div className="border-t border-gray-200 dark:border-slate-700 pt-2 flex justify-between font-semibold">
                    <span className="text-gray-900 dark:text-white">Total</span>
                    <span className="text-gray-900 dark:text-white" data-testid="text-sidebar-total">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Link href="/checkout" onClick={onClose}>
                    <Button size="lg" className="w-full bg-blue-600 hover:bg-blue-700" data-testid="button-sidebar-checkout">
                      Checkout
                    </Button>
                  </Link>
                  <Link href="/cart" onClick={onClose}>
                    <Button variant="outline" size="lg" className="w-full" data-testid="button-sidebar-view-cart">
                      View Cart
                    </Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
