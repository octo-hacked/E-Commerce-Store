import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { GridProductCard } from "@/components/GridProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Clock, Star, TrendingUp, Sparkles } from "lucide-react";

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
  isNew: boolean;
}

const newProducts: Product[] = [
  {
    id: 1,
    name: "Midnight Elegance Watch",
    price: 2499.99,
    image: gridProduct2,
    altImage: gridProduct2Alt,
    category: "Watches",
    description: "Swiss-made luxury timepiece with midnight black ceramic case and diamond markers",
    badge: "Just Dropped",
    popularity: 95,
    inStock: true,
    createdAt: new Date("2024-02-15"),
    isNew: true,
  },
  {
    id: 2,
    name: "Aurora Crystal Necklace",
    price: 1899.99,
    image: gridProduct6,
    altImage: gridProduct6Alt,
    category: "Jewelry",
    description: "Stunning necklace featuring rare aurora crystals in 18k white gold setting",
    badge: "Limited Edition",
    popularity: 98,
    inStock: true,
    createdAt: new Date("2024-02-14"),
    isNew: true,
  },
  {
    id: 3,
    name: "Platinum Cufflinks",
    price: 599.99,
    image: gridProduct3,
    altImage: gridProduct3Alt,
    category: "Accessories",
    description: "Handcrafted platinum cufflinks with intricate geometric design",
    badge: "New",
    popularity: 87,
    inStock: true,
    createdAt: new Date("2024-02-13"),
    isNew: true,
  },
  {
    id: 4,
    name: "Velvet Evening Gown",
    price: 899.99,
    image: gridProduct4,
    altImage: gridProduct4Alt,
    category: "Clothing",
    description: "Luxurious velvet evening gown with hand-sewn beadwork",
    badge: "Trending",
    popularity: 92,
    inStock: true,
    createdAt: new Date("2024-02-12"),
    isNew: true,
  },
  {
    id: 5,
    name: "Italian Leather Loafers",
    price: 459.99,
    originalPrice: 599.99,
    image: gridProduct1,
    altImage: gridProduct1Alt,
    category: "Footwear",
    description: "Handcrafted Italian leather loafers with signature luxury detailing",
    badge: "Early Bird",
    popularity: 89,
    inStock: true,
    createdAt: new Date("2024-02-11"),
    isNew: true,
  },
  {
    id: 6,
    name: "Designer Silk Scarf",
    price: 299.99,
    image: gridProduct5,
    altImage: gridProduct5Alt,
    category: "Accessories",
    description: "Premium silk scarf with exclusive artistic print",
    badge: "New",
    popularity: 84,
    inStock: true,
    createdAt: new Date("2024-02-10"),
    isNew: true,
  },
];

const NewArrivals = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 6,
    hours: 23,
    minutes: 45,
    seconds: 30,
  });

  // Countdown timer for early access
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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
      <section className="pt-20 pb-12 bg-gradient-to-br from-primary/5 via-background to-accent/5 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 bg-primary/20 border-primary/50 text-primary animate-pulse">
              <Sparkles className="w-3 h-3 mr-1" />
              Fresh Arrivals
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              New Arrivals
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Be the first to discover our latest luxury pieces. Each item is carefully selected 
              for its exceptional quality and timeless appeal.
            </p>

            {/* Early Access Countdown */}
            <motion.div
              className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <div className="flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-primary mr-2" />
                <span className="text-sm font-medium text-primary">Early Access Ends In</span>
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">{timeLeft.days}</div>
                  <div className="text-xs text-muted-foreground">Days</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">{timeLeft.hours}</div>
                  <div className="text-xs text-muted-foreground">Hours</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">{timeLeft.minutes}</div>
                  <div className="text-xs text-muted-foreground">Minutes</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-primary">{timeLeft.seconds}</div>
                  <div className="text-xs text-muted-foreground">Seconds</div>
                </div>
              </div>
            </motion.div>

            <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-primary" />
                <span>Exclusive First Access</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>Limited Quantities</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span>Premium Quality</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-primary/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000" />
      </section>

      {/* New Products Grid */}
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
              Latest Additions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover the newest pieces in our luxury collection, each one a testament to exceptional craftsmanship.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {newProducts.map((product, index) => (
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

      {/* Newsletter Signup */}
      <section className="py-16 bg-gradient-to-r from-primary/10 via-accent/5 to-primary/10">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-3xl font-display font-bold text-gradient-primary mb-4">
              Stay Updated
            </h3>
            <p className="text-muted-foreground mb-6">
              Be the first to know about new arrivals, exclusive collections, and special offers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background/50 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6">
                Subscribe
              </Button>
            </div>
          </motion.div>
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

export default NewArrivals;
