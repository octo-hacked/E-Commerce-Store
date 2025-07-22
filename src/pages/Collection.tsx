import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { GridProductCard } from "@/components/GridProductCard";
import { FilterPanel, FilterState, SortOption } from "@/components/FilterPanel";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Filter, Grid, List, Search, Crown, Star } from "lucide-react";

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
    description: "Handcrafted leather oxford shoes with premium finishing and exceptional comfort for the modern gentleman.",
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
    description: "Elegant 18k gold earrings featuring brilliant-cut diamonds that sparkle with every movement.",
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
    description: "Premium leather bifold wallet with RFID protection and multiple card slots for the discerning professional.",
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
    description: "Sophisticated black evening dress crafted from premium silk with an elegant silhouette perfect for special occasions.",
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
    description: "Luxury silk tie with unique pattern design, perfect for the sophisticated professional.",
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
    description: "Exquisite 18k gold bracelet featuring ethically sourced diamonds in a timeless design.",
    badge: "Limited",
    popularity: 90,
    inStock: false,
    createdAt: new Date("2024-02-05"),
  },
];

const Collection = () => {
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");

  const handleFilterChange = (filters: FilterState) => {
    let filtered = allProducts;

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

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

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query) {
      const filtered = allProducts.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredProducts(filtered);
    } else {
      setFilteredProducts(allProducts);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <UltraNavbar cartItemCount={3} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 bg-primary/10 border-primary/30 text-primary">
              <Crown className="w-3 h-3 mr-1" />
              Complete Collection
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              The Full Collection
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Explore our comprehensive range of luxury items. From timeless classics to 
              contemporary masterpieces, discover pieces that define exceptional style.
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search for products, categories, or descriptions..."
                  value={searchQuery}
                  onChange={handleSearch}
                  className="w-full pl-12 pr-4 py-4 rounded-full border border-border bg-card/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-lg"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-primary" />
                <span>Luxury Craftsmanship</span>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs px-2 py-1">
                  {filteredProducts.length} Items
                </Badge>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Controls */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
                All Products
              </h2>
              <Badge variant="secondary" className="text-sm">
                {filteredProducts.length} items
              </Badge>
            </div>
            
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFilterOpen(true)}
                className="flex items-center gap-2"
              >
                <Filter className="w-4 h-4" />
                Filters & Sort
              </Button>
              
              <div className="flex items-center border border-border rounded-lg overflow-hidden">
                <Button
                  variant={viewMode === "grid" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("grid")}
                  className="rounded-none border-0"
                >
                  <Grid className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === "list" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewMode("list")}
                  className="rounded-none border-0"
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={`grid gap-4 md:gap-6 ${
              viewMode === "grid" 
                ? "grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" 
                : "grid-cols-1 max-w-4xl mx-auto"
            }`}>
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.05 }}
                >
                  <GridProductCard
                    product={product}
                    index={index}
                    onQuickView={handleQuickView}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Search className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
              <h3 className="text-xl font-display font-bold text-foreground mb-2">
                No products found
              </h3>
              <p className="text-muted-foreground mb-6">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <Button 
                onClick={() => {
                  setSearchQuery("");
                  setFilteredProducts(allProducts);
                }}
                variant="outline"
              >
                Clear Search
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient-primary mb-4">
              Explore by Category
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Discover curated selections within our specialized categories.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {["Jewelry", "Footwear", "Accessories", "Clothing"].map((category) => (
                <Button
                  key={category}
                  variant="outline"
                  onClick={() => {
                    const filtered = allProducts.filter(p => p.category === category);
                    setFilteredProducts(filtered);
                    setSearchQuery("");
                  }}
                  className="hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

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

export default Collection;
