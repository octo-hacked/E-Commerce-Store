import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { GridProductCard } from "@/components/GridProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { 
  Sparkles, 
  Target, 
  Heart, 
  User, 
  TrendingUp,
  Star,
  Zap,
  Gift,
  Crown
} from "lucide-react";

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
  matchPercentage?: number;
  reason?: string;
}

const personalizedProducts: Product[] = [
  {
    id: 1,
    name: "Diamond Tennis Bracelet",
    price: 2499.99,
    image: gridProduct6,
    altImage: gridProduct6Alt,
    category: "Jewelry",
    description: "Stunning tennis bracelet with ethically sourced diamonds, perfect for elegant occasions.",
    badge: "Perfect Match",
    popularity: 98,
    inStock: true,
    createdAt: new Date("2024-02-15"),
    matchPercentage: 95,
    reason: "Based on your love for elegant jewelry"
  },
  {
    id: 2,
    name: "Italian Leather Handbag",
    price: 899.99,
    originalPrice: 1199.99,
    image: gridProduct3,
    altImage: gridProduct3Alt,
    category: "Accessories",
    description: "Handcrafted Italian leather handbag with gold hardware and premium finishing.",
    badge: "Trending",
    popularity: 92,
    inStock: true,
    createdAt: new Date("2024-02-14"),
    matchPercentage: 88,
    reason: "Matches your sophisticated style"
  },
  {
    id: 3,
    name: "Midnight Blue Evening Gown",
    price: 1299.99,
    image: gridProduct4,
    altImage: gridProduct4Alt,
    category: "Clothing",
    description: "Exquisite midnight blue evening gown with hand-sewn beadwork and flowing silhouette.",
    badge: "Exclusive",
    popularity: 89,
    inStock: true,
    createdAt: new Date("2024-02-13"),
    matchPercentage: 91,
    reason: "Perfect for your upcoming events"
  },
  {
    id: 4,
    name: "Swiss Luxury Watch",
    price: 3999.99,
    image: gridProduct2,
    altImage: gridProduct2Alt,
    category: "Watches",
    description: "Swiss-made luxury timepiece with automatic movement and sapphire crystal.",
    badge: "Investment Piece",
    popularity: 96,
    inStock: true,
    createdAt: new Date("2024-02-12"),
    matchPercentage: 93,
    reason: "Complements your timepiece collection"
  },
  {
    id: 5,
    name: "Platinum Cufflinks",
    price: 799.99,
    image: gridProduct1,
    altImage: gridProduct1Alt,
    category: "Accessories",
    description: "Handcrafted platinum cufflinks with unique geometric design and diamond accents.",
    badge: "Limited Edition",
    popularity: 85,
    inStock: true,
    createdAt: new Date("2024-02-11"),
    matchPercentage: 87,
    reason: "Perfect for formal occasions"
  },
  {
    id: 6,
    name: "Cashmere Scarf",
    price: 399.99,
    originalPrice: 499.99,
    image: gridProduct5,
    altImage: gridProduct5Alt,
    category: "Accessories",
    description: "Luxurious cashmere scarf in seasonal colors with hand-finished edges.",
    badge: "Seasonal",
    popularity: 79,
    inStock: true,
    createdAt: new Date("2024-02-10"),
    matchPercentage: 84,
    reason: "Matches your winter wardrobe"
  },
];

const trendingItems: Product[] = [
  {
    id: 7,
    name: "Rose Gold Pendant",
    price: 699.99,
    image: gridProduct2,
    altImage: gridProduct2Alt,
    category: "Jewelry",
    description: "Delicate rose gold pendant with natural pearl and diamond details.",
    badge: "Trending",
    popularity: 94,
    inStock: true,
    createdAt: new Date("2024-02-16"),
  },
  {
    id: 8,
    name: "Designer Sunglasses",
    price: 449.99,
    image: gridProduct3,
    altImage: gridProduct3Alt,
    category: "Accessories",
    description: "Limited edition designer sunglasses with titanium frame and premium lenses.",
    badge: "New",
    popularity: 88,
    inStock: true,
    createdAt: new Date("2024-02-15"),
  },
  {
    id: 9,
    name: "Silk Evening Clutch",
    price: 299.99,
    image: gridProduct4,
    altImage: gridProduct4Alt,
    category: "Accessories",
    description: "Elegant silk evening clutch with crystal embellishments and chain strap.",
    badge: "Hot",
    popularity: 91,
    inStock: true,
    createdAt: new Date("2024-02-14"),
  },
];

const Recommendations = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"personal" | "trending" | "wishlist">("personal");

  const handleQuickView = (product: Product) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  const closeQuickView = () => {
    setIsQuickViewOpen(false);
    setSelectedProduct(null);
  };

  const getTabContent = () => {
    switch (activeTab) {
      case "personal":
        return personalizedProducts;
      case "trending":
        return trendingItems;
      case "wishlist":
        return personalizedProducts.slice(0, 3); // Mock wishlist items
      default:
        return personalizedProducts;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <UltraNavbar cartItemCount={3} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-purple-500/10 via-background to-pink-500/10 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-6 bg-purple-500/20 border-purple-500/50 text-purple-500">
              <Sparkles className="w-3 h-3 mr-1" />
              Personalized for You
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              Your Personal Picks
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Discover luxury items carefully selected based on your style preferences, 
              browsing history, and personal taste. Each recommendation is tailored 
              specifically for you.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 max-w-2xl mx-auto">
              <div className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4">
                <Target className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-purple-500">95%</div>
                <div className="text-xs text-muted-foreground">Match Rate</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-pink-500/20 rounded-xl p-4">
                <Heart className="w-6 h-6 text-pink-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-pink-500">{personalizedProducts.length}</div>
                <div className="text-xs text-muted-foreground">Curated Items</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-blue-500/20 rounded-xl p-4">
                <Star className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-blue-500">AI</div>
                <div className="text-xs text-muted-foreground">Powered</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-xl p-4">
                <Zap className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <div className="text-lg font-bold text-green-500">Daily</div>
                <div className="text-xs text-muted-foreground">Updates</div>
              </div>
            </div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                <span>Personalized Curation</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Trending Updates</span>
              </div>
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-primary" />
                <span>Exclusive Access</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>

      {/* Tabs Navigation */}
      <section className="py-8 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="flex justify-center">
            <div className="bg-card border border-border rounded-full p-1 shadow-lg">
              <div className="flex gap-1">
                <Button
                  variant={activeTab === "personal" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("personal")}
                  className="rounded-full px-6"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  For You
                </Button>
                <Button
                  variant={activeTab === "trending" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("trending")}
                  className="rounded-full px-6"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Trending
                </Button>
                <Button
                  variant={activeTab === "wishlist" ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setActiveTab("wishlist")}
                  className="rounded-full px-6"
                >
                  <Heart className="w-4 h-4 mr-2" />
                  Wishlist
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recommendations Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              {activeTab === "personal" && "Curated Just for You"}
              {activeTab === "trending" && "Trending Now"}
              {activeTab === "wishlist" && "Your Wishlist Favorites"}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {activeTab === "personal" && "Items selected based on your unique style and preferences."}
              {activeTab === "trending" && "The most popular luxury items among our discerning customers."}
              {activeTab === "wishlist" && "Items you've saved for future consideration."}
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {getTabContent().map((product, index) => (
              <motion.div
                key={`${activeTab}-${product.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Match Percentage Badge for Personal Tab */}
                {activeTab === "personal" && product.matchPercentage && (
                  <div className="absolute top-2 left-2 z-10 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
                    {product.matchPercentage}% Match
                  </div>
                )}
                
                <GridProductCard
                  product={product}
                  index={index}
                  onQuickView={handleQuickView}
                />
                
                {/* Recommendation Reason */}
                {activeTab === "personal" && product.reason && (
                  <div className="mt-2 text-xs text-muted-foreground text-center italic">
                    {product.reason}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Style Quiz CTA */}
      <section className="py-16 bg-gradient-to-r from-purple-500/5 to-pink-500/5">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Crown className="w-16 h-16 text-primary mx-auto mb-6" />
            <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient-primary mb-4">
              Get Even Better Recommendations
            </h3>
            <p className="text-lg text-muted-foreground mb-8">
              Take our style quiz to help us understand your preferences better and 
              receive more personalized luxury recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Take Style Quiz
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary text-primary hover:bg-primary/10 px-8"
              >
                <User className="w-4 h-4 mr-2" />
                Update Preferences
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              How Our AI Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced recommendation engine learns from your preferences to suggest perfect matches.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: User,
                title: "Learn Your Style",
                description: "We analyze your browsing history, purchases, and style preferences to understand your unique taste."
              },
              {
                icon: Target,
                title: "Smart Matching",
                description: "Our AI algorithm matches you with items that align with your style, size, and budget preferences."
              },
              {
                icon: Star,
                title: "Continuous Improvement",
                description: "The more you interact with recommendations, the better our suggestions become over time."
              }
            ].map((step, index) => (
              <motion.div
                key={step.title}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
              >
                <div className="bg-card border border-border rounded-xl p-6 hover:shadow-luxury transition-all duration-300">
                  <step.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-display font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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

export default Recommendations;
