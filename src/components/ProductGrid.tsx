import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Filter } from "lucide-react";
import { GridProductCard } from "./GridProductCard";
import { FilterPanel, FilterState, SortOption } from "./FilterPanel";
import { QuickViewModal } from "./QuickViewModal";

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

const allProducts: Product[] = [
  {
    id: 1,
    name: "Premium Oxford Shoes",
    price: 299.99,
    originalPrice: 399.99,
    image: gridProduct1,
    altImage: gridProduct1Alt,
    category: "Footwear",
    description:
      "Handcrafted leather oxford shoes with premium finishing and exceptional comfort for the modern gentleman.",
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
    description:
      "Elegant 18k gold earrings featuring brilliant-cut diamonds that sparkle with every movement.",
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
    description:
      "Premium leather bifold wallet with RFID protection and multiple card slots for the discerning professional.",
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
    description:
      "Sophisticated black evening dress crafted from premium silk with an elegant silhouette perfect for special occasions.",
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
    description:
      "Pure silk tie with intricate pattern design, perfect for formal occasions and business meetings.",
    popularity: 71,
    inStock: true,
    createdAt: new Date("2024-01-22"),
  },
  {
    id: 6,
    name: "Gold Diamond Bracelet",
    price: 1299.99,
    image: gridProduct6,
    altImage: gridProduct6Alt,
    category: "Jewelry",
    description:
      "Exquisite 18k gold bracelet adorned with premium diamonds, a timeless piece of luxury jewelry.",
    badge: "Limited",
    popularity: 93,
    inStock: false,
    createdAt: new Date("2024-02-05"),
  },
];

export const ProductGrid = () => {
  const [filteredProducts, setFilteredProducts] =
    useState<Product[]>(allProducts);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleFilterChange = (filters: FilterState) => {
    let filtered = allProducts;

    // Filter by categories
    if (filters.categories.length > 0) {
      filtered = filtered.filter((product) =>
        filters.categories.includes(product.category),
      );
    }

    // Filter by price range
    filtered = filtered.filter(
      (product) =>
        product.price >= filters.priceRange[0] &&
        product.price <= filters.priceRange[1],
    );

    // Filter by stock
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

  // Calculate parallax effect for depth shadows
  const shadowOffset = Math.max(0, (scrollY - 800) * 0.1);

  return (
        <section className="py-8 md:py-20 bg-background relative overflow-hidden">
      {/* Parallax Depth Shadows */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            to bottom,
            transparent 0%,
            hsl(var(--primary) / 0.05) ${20 + shadowOffset}%,
            hsl(var(--primary) / 0.1) ${40 + shadowOffset}%,
            transparent 100%
          )`,
        }}
      />

      <div className="container mx-auto px-4">
        {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 md:mb-16 gap-4 md:gap-0">
          <div className="text-center md:text-left">
            <motion.h2
              className="text-2xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-primary mb-1 md:mb-4"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              Full Collection
            </motion.h2>
            <motion.p
                            className="text-sm md:text-xl text-muted-foreground"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Explore our complete range of luxury products
            </motion.p>
          </div>

          {/* Filter Button */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex justify-center md:justify-end"
          >
            <Button
              onClick={() => setIsFilterOpen(true)}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Filter className="w-4 h-4" />
              Filters & Sort
            </Button>
          </motion.div>
        </div>

        {/* Product Grid - Mobile: 2 columns, Desktop: 3-4 columns */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2 md:gap-6">
          {filteredProducts.map((product, index) => (
            <GridProductCard
              key={product.id}
              product={product}
              index={index}
              onQuickView={handleQuickView}
            />
          ))}
        </div>

        {/* CTA Section - Enhanced Visibility */}
        <motion.div
          className="mt-12 md:mt-20 text-center relative z-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="bg-gradient-to-br from-primary/20 via-accent/10 to-primary/20 rounded-3xl p-6 md:p-12 border border-primary/30 shadow-luxury backdrop-blur-sm">
            <motion.h3
              className="text-xl md:text-4xl font-display font-bold text-gradient-primary mb-3 md:mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Discover More Luxury
            </motion.h3>
            <motion.p
              className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Experience our complete collection with exclusive pieces, limited
              editions, and personalized recommendations just for you.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <Button
                size="lg"
                className="hero-button bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground px-8 py-3 text-sm md:text-lg font-semibold shadow-glow w-full sm:w-auto"
                onClick={() => {
                  // Navigate to full collection page
                  window.location.href = "/collection";
                }}
              >
                ✨ View Full Collection
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary/50 text-primary hover:bg-primary/10 px-8 py-3 text-sm md:text-lg backdrop-blur-sm w-full sm:w-auto"
                onClick={() => {
                  // Navigate to personalized recommendations
                  window.location.href = "/recommendations";
                }}
              >
                🎯 Get Personalized Picks
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xl text-muted-foreground mb-4">
              No products found matching your criteria
            </p>
            <Button onClick={() => setIsFilterOpen(true)}>
              Adjust Filters
            </Button>
          </motion.div>
        )}
      </div>

      {/* Filter Panel */}
      <FilterPanel
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onFilterChange={handleFilterChange}
        onSortChange={handleSortChange}
      />

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        isOpen={isQuickViewOpen}
        onClose={closeQuickView}
      />
    </section>
  );
};
