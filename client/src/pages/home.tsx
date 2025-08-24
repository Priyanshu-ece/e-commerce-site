import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import ProductGrid from "@/components/product/product-grid";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const { data: featuredProducts = [], isLoading: featuredLoading } = useQuery({
    queryKey: ["/api/products/featured"],
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["/api/categories"],
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                    Discover Your
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-amber-500 ml-4">
                      Perfect Style
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                    Shop the latest trends with our curated collection of premium products. Quality, style, and affordability in one place.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/products">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700" data-testid="button-shop-now">
                      Shop Now
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" data-testid="button-view-collections">
                    View Collections
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-2xl shadow-2xl w-full h-96 bg-gradient-to-br from-blue-100 to-amber-100 dark:from-blue-900 dark:to-amber-900 flex items-center justify-center">
                  <img 
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                    alt="Hero fashion showcase" 
                    className="rounded-2xl shadow-2xl w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                
                <Card className="absolute -top-4 -left-4 shadow-lg">
                  <CardContent className="p-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
                        <Star className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm" data-testid="text-rating">4.9/5 Rating</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400" data-testid="text-reviews">2,849 Reviews</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="py-16 bg-white dark:bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Shop by Category</h2>
              <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Explore our diverse range of products across different categories
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {categories.length > 0 ? (
                categories.map((category: any) => (
                  <Link key={category.id} href={`/products?category=${category.id}`}>
                    <div className="group cursor-pointer" data-testid={`card-category-${category.id}`}>
                      <div className="relative overflow-hidden rounded-xl bg-gray-100 dark:bg-slate-800 aspect-square">
                        <img 
                          src={category.imageUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=400"} 
                          alt={category.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" 
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300"></div>
                        <div className="absolute bottom-4 left-4 text-white">
                          <h3 className="font-semibold text-lg">{category.name}</h3>
                          <p className="text-sm opacity-90">Browse Collection</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                // Default categories if none exist
                <div className="col-span-full text-center py-8">
                  <p className="text-gray-500 dark:text-gray-400">No categories available at the moment.</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16 bg-gray-50 dark:bg-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Featured Products</h2>
                <p className="text-gray-600 dark:text-gray-300">Handpicked items just for you</p>
              </div>
              <Link href="/products">
                <Button variant="outline" className="text-blue-600 hover:text-blue-700" data-testid="button-view-all">
                  View All
                </Button>
              </Link>
            </div>

            {featuredLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="bg-gray-200 dark:bg-slate-700 rounded-xl h-48 mb-4"></div>
                    <div className="space-y-2">
                      <div className="bg-gray-200 dark:bg-slate-700 h-4 rounded w-3/4"></div>
                      <div className="bg-gray-200 dark:bg-slate-700 h-4 rounded w-1/2"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : featuredProducts.length > 0 ? (
              <ProductGrid products={featuredProducts} />
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-500 dark:text-gray-400">No featured products available at the moment.</p>
              </div>
            )}
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 bg-blue-600">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-8 text-lg">Get the latest products, deals, and trends delivered to your inbox</p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg border-0 focus:ring-2 focus:ring-white/50 focus:outline-none"
                data-testid="input-newsletter-email"
              />
              <Button 
                className="bg-amber-500 hover:bg-amber-600 text-white"
                data-testid="button-subscribe"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
