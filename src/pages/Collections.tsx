import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { GridProductCard } from "@/components/GridProductCard";
import { FilterPanel, FilterState, SortOption } from "@/components/FilterPanel";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Filter, Grid, List, ArrowRight } from "lucide-react";

// Import images
import gridProduct1 from "@/assets/grid-product-1.jpg";
import gridProduct1Alt from "@/assets/grid-product-1-alt.jpg";
import gridProduct2 from "@/assets/grid-product-2.jpg";
import gridProduct2Alt from "@/assets/grid-product-2-alt.jpg";
import gridProduct3 from "@/assets/grid-product-3.jpg";
import gridProduct3Alt from "@/assets/grid-product-3-alt.jpg";
import gridProduct4 from "@/assets/grid-product-4.jpg";
import gridProduct4Alt from "@/assets/grid-product-4-alt.jpg";
import gridProduct5 from "@/assets/grid-product-5.jpg";
import gridProduct5Alt from "@/assets/grid-product-5-alt.jpg";
import gridProduct6 from "@/assets/grid-product-6.jpg";
import gridProduct6Alt from "@/assets/grid-product-6-alt.jpg";

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  altImage: string;
  category: string;
  description: string;
  badge?: string;
  popularity: number;
  inStock: boolean;
  createdAt: Date;
}

const collections = [
  {
    id: "luxury-watches",
    name: "Luxury Watches",
    description: "Timeless elegance in every piece",
    image: gridProduct2,
    productCount: 24,
  },
  {
    id: "designer-jewelry",
    name: "Designer Jewelry",
    description: "Exquisite craftsmanship and precious stones",
    image: gridProduct2,
    productCount: 18,
  },
  {
    id: "premium-accessories",
    name: "Premium Accessories",
    description: "Complete your look with luxury accessories",
    image: gridProduct3,
    productCount: 32,
  },
  {
    id: "evening-wear",
    name: "Evening Wear",
    description: "Sophisticated attire for special occasions",
    image: gridProduct4,
    productCount: 15,
  },
  {
    id: "leather-goods",
    name: "Leather Goods",
    description: "Handcrafted luxury leather items",
    image: gridProduct1,
    productCount: 21,
  },
  {
    id: "limited-edition",
    name: "Limited Edition",
    description: "Exclusive pieces for discerning collectors",
    image: gridProduct6,
    productCount: 8,
  },
];

const allProducts: Product[] = [
  {
    id: 1,
    name: "Premium Oxford Shoes",
    price: 299.99,
    originalPrice: 399.99,
    image: gridProduct1,
    altImage: gridProduct1Alt,
    category: "Footwear",
    description: "Handcrafted leather oxford shoes with premium finishing",
    badge: "Sale",
    popularity: 95,
    inStock: true,
    createdAt: new Date("2024-01-15"),
  },
  {
    id: 2,
    name: "Diamond Drop Earrings",
    price: 899.99,
    image: gridProduct2,
    altImage: gridProduct2Alt,
    category: "Jewelry",
    description: "Elegant 18k gold earrings featuring brilliant-cut diamonds",
    badge: "Bestseller",
    popularity: 88,
    inStock: true,
    createdAt: new Date("2024-02-01"),
  },
  {
    id: 3,
    name: "Luxury Leather Wallet",
    price: 149.99,
    originalPrice: 199.99,
    image: gridProduct3,
    altImage: gridProduct3Alt,
    category: "Accessories",
    description: "Premium leather bifold wallet with RFID protection",
    popularity: 76,
    inStock: true,
    createdAt: new Date("2024-01-28"),
  },
  {
    id: 4,
    name: "Evening Cocktail Dress",
    price: 459.99,
    image: gridProduct4,
    altImage: gridProduct4Alt,
    category: "Clothing",
    description: "Sophisticated black evening dress crafted from premium silk",
    badge: "New",
    popularity: 82,
    inStock: true,
    createdAt: new Date("2024-02-10"),
  },
  {
    id: 5,
    name: "Silk Designer Tie",
    price: 89.99,
    originalPrice: 120.0,
    image: gridProduct5,
    altImage: gridProduct5Alt,
    category: "Accessories",
    description: "Luxury silk tie with unique pattern design",
    popularity: 71,
    inStock: true,
    createdAt: new Date("2024-01-20"),
  },
  {
    id: 6,
    name: "Gold Diamond Bracelet",
    price: 1299.99,
    image: gridProduct6,
    altImage: gridProduct6Alt,
    category: "Jewelry",
    description: "18k gold bracelet with diamonds",
    badge: "Limited",
    popularity: 90,
    inStock: false,
    createdAt: new Date("2024-02-05"),
  },
];

const Collections = () => {
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleCollectionClick = (collectionId: string) => {
    setSelectedCollection(collectionId);
    // Filter products by collection logic would go here
    setFilteredProducts(allProducts);
  };

  const handleFilterChange = (filters: FilterState) => {
    let filtered = allProducts;
    
    if (filters.categories.length > 0) {
      filtered = filtered.filter((product) =>
        filters.categories.includes(product.category),
      );
    }

    filtered = filtered.filter(
      (product) =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1],
    );

    if (filters.inStock) {
      filtered = filtered.filter((product) => product.inStock);
    }

    setFilteredProducts(filtered);
  };

  const handleSortChange = (sort: SortOption) => {
    const sorted = [...filteredProducts].sort((a, b) => {
      switch (sort) {
        case "newest":
          return b.createdAt.getTime() - a.createdAt.getTime();
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "popular":
          return b.popularity - a.popularity;
        default:
          return 0;
      }
    });
    setFilteredProducts(sorted);
  };

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setSelectedProduct(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <UltraNavbar cartItemCount={3} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-background via-muted/20 to-background">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 bg-primary/10 border-primary/30 text-primary">
              Luxury Collections
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              Discover Our Collections
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Explore our carefully curated collections of premium fashion, jewelry, and accessories.
              Each piece represents the pinnacle of luxury and craftsmanship.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      {!selectedCollection && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {collections.map((collection, index) => (
                <motion.div
                  key={collection.id}
                  className="group cursor-pointer"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onClick={() => handleCollectionClick(collection.id)}
                >
                  <div className="relative overflow-hidden rounded-2xl bg-card border border-border shadow-lg hover:shadow-luxury transition-all duration-300">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={collection.image}
                        alt={collection.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <h3 className="text-xl md:text-2xl font-display font-bold mb-2">
                        {collection.name}
                      </h3>
                      <p className="text-sm text-white/80 mb-3">
                        {collection.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">
                          {collection.productCount} Items
                        </span>
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Products Section */}
      {selectedCollection && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Back Button & Header */}
            <div className="flex items-center justify-between mb-8">
              <Button
                variant="outline"
                onClick={() => setSelectedCollection(null)}
                className="mb-4"
              >
                ← Back to Collections
              </Button>
              
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setIsFilterOpen(true)}
                >
                  <Filter className="w-4 h-4" />
                </Button>
                
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant={viewMode === "grid" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <Grid className="w-4 h-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className={`grid gap-4 md:gap-6 ${
              viewMode === "grid" 
                ? "grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                : "grid-cols-1"
            }`}>
              {filteredProducts.map((product, index) => (
                <GridProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onQuickView={handleQuickView}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Filter Panel */}
      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
      />

      {/* Quick View Modal */}
      {selectedProduct && (
        <QuickViewModal
          product={selectedProduct}
          isOpen={isQuickViewOpen}
          onClose={closeQuickView}
        />
      )}
    </div>
  );
};

export default Collections;
