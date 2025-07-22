import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CustomCursor } from "@/components/CustomCursor";
import { UltraNavbar } from "@/components/UltraNavbar";
import { GridProductCard } from "@/components/GridProductCard";
import { QuickViewModal } from "@/components/QuickViewModal";
import { Flame, Percent, Timer, Tag, Zap } from "lucide-react";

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
  originalPrice: number;
  image: string;
  altImage: string;
  category: string;
  description: string;
  badge?: string;
  popularity: number;
  inStock: boolean;
  createdAt: Date;
  discountPercent: number;
}

const saleProducts: Product[] = [
  {
    id: 1,
    name: "Premium Oxford Shoes",
    price: 199.99,
    originalPrice: 399.99,
    image: gridProduct1,
    altImage: gridProduct1Alt,
    category: "Footwear",
    description: "Handcrafted leather oxford shoes with premium finishing",
    badge: "50% OFF",
    popularity: 95,
    inStock: true,
    createdAt: new Date("2024-01-15"),
    discountPercent: 50,
  },
  {
    id: 2,
    name: "Diamond Drop Earrings",
    price: 699.99,
    originalPrice: 999.99,
    image: gridProduct2,
    altImage: gridProduct2Alt,
    category: "Jewelry",
    description: "Elegant 18k gold earrings featuring brilliant-cut diamonds",
    badge: "30% OFF",
    popularity: 88,
    inStock: true,
    createdAt: new Date("2024-02-01"),
    discountPercent: 30,
  },
  {
    id: 3,
    name: "Luxury Leather Wallet",
    price: 99.99,
    originalPrice: 199.99,
    image: gridProduct3,
    altImage: gridProduct3Alt,
    category: "Accessories",
    description: "Premium leather bifold wallet with RFID protection",
    badge: "50% OFF",
    popularity: 76,
    inStock: true,
    createdAt: new Date("2024-01-28"),
    discountPercent: 50,
  },
  {
    id: 4,
    name: "Evening Cocktail Dress",
    price: 299.99,
    originalPrice: 459.99,
    image: gridProduct4,
    altImage: gridProduct4Alt,
    category: "Clothing",
    description: "Sophisticated black evening dress crafted from premium silk",
    badge: "35% OFF",
    popularity: 82,
    inStock: true,
    createdAt: new Date("2024-02-10"),
    discountPercent: 35,
  },
  {
    id: 5,
    name: "Silk Designer Tie",
    price: 59.99,
    originalPrice: 120.0,
    image: gridProduct5,
    altImage: gridProduct5Alt,
    category: "Accessories",
    description: "Luxury silk tie with unique pattern design",
    badge: "50% OFF",
    popularity: 71,
    inStock: true,
    createdAt: new Date("2024-01-20"),
    discountPercent: 50,
  },
  {
    id: 6,
    name: "Gold Diamond Bracelet",
    price: 899.99,
    originalPrice: 1299.99,
    image: gridProduct6,
    altImage: gridProduct6Alt,
    category: "Jewelry",
    description: "18k gold bracelet with diamonds",
    badge: "31% OFF",
    popularity: 90,
    inStock: true,
    createdAt: new Date("2024-02-05"),
    discountPercent: 31,
  },
];

const Sale = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 23,
    seconds: 45,
  });

  // Flash sale countdown timer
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

  const totalSavings = saleProducts.reduce((total, product) => 
    total + (product.originalPrice - product.price), 0
  );

  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <UltraNavbar cartItemCount={3} />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-red-500/10 via-background to-orange-500/10 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge variant="outline" className="mb-4 bg-red-500/20 border-red-500/50 text-red-500 animate-pulse">
              <Flame className="w-3 h-3 mr-1" />
              Flash Sale
            </Badge>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-gradient-primary mb-6">
              Luxury Sale Event
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Discover exceptional savings on our premium collection. Limited time offers 
              on luxury fashion, jewelry, and accessories.
            </p>

            {/* Sale Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <motion.div
                className="bg-card/50 backdrop-blur-sm border border-red-500/20 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <Percent className="w-6 h-6 text-red-500 mx-auto mb-2" />
                <div className="text-xl md:text-2xl font-bold text-red-500">Up to 50%</div>
                <div className="text-xs text-muted-foreground">Discount</div>
              </motion.div>
              
              <motion.div
                className="bg-card/50 backdrop-blur-sm border border-green-500/20 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Tag className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <div className="text-xl md:text-2xl font-bold text-green-500">${totalSavings.toFixed(0)}</div>
                <div className="text-xs text-muted-foreground">Total Savings</div>
              </motion.div>
              
              <motion.div
                className="bg-card/50 backdrop-blur-sm border border-blue-500/20 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <Zap className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <div className="text-xl md:text-2xl font-bold text-blue-500">{saleProducts.length}</div>
                <div className="text-xs text-muted-foreground">Items on Sale</div>
              </motion.div>
              
              <motion.div
                className="bg-card/50 backdrop-blur-sm border border-purple-500/20 rounded-xl p-4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Timer className="w-6 h-6 text-purple-500 mx-auto mb-2" />
                <div className="text-xl md:text-2xl font-bold text-purple-500">Limited</div>
                <div className="text-xs text-muted-foreground">Time Only</div>
              </motion.div>
            </div>

            {/* Flash Sale Countdown */}
            <motion.div
              className="bg-gradient-to-r from-red-500/10 to-orange-500/10 backdrop-blur-sm border border-red-500/30 rounded-2xl p-6 mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <div className="flex items-center justify-center mb-4">
                <Flame className="w-5 h-5 text-red-500 mr-2 animate-pulse" />
                <span className="text-sm font-medium text-red-500">Flash Sale Ends In</span>
              </div>
              <div className="grid grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-red-500">{timeLeft.days}</div>
                  <div className="text-xs text-muted-foreground">Days</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-red-500">{timeLeft.hours}</div>
                  <div className="text-xs text-muted-foreground">Hours</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-red-500">{timeLeft.minutes}</div>
                  <div className="text-xs text-muted-foreground">Minutes</div>
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold text-red-500">{timeLeft.seconds}</div>
                  <div className="text-xs text-muted-foreground">Seconds</div>
                </div>
              </div>
            </motion.div>

            <Button 
              size="lg" 
              className="bg-gradient-to-r from-red-500 to-orange-500 hover:from-red-600 hover:to-orange-600 text-white font-semibold px-8 py-3"
            >
              Shop Sale Now
            </Button>
          </motion.div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-red-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-10 w-32 h-32 bg-orange-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-500" />
      </section>

      {/* Sale Products Grid */}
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
              Hot Deals
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Exceptional discounts on premium items. These prices won't last long!
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
            {saleProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <GridProductCard
                  product={product}
                  index={index}
                  onQuickView={handleQuickView}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sale Banner */}
      <section className="py-16 bg-gradient-to-r from-red-500/5 to-orange-500/5 border-y border-red-500/10">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl md:text-4xl font-display font-bold text-gradient-primary mb-4">
              Don't Miss Out!
            </h3>
            <p className="text-lg text-muted-foreground mb-6">
              These exclusive discounts are available for a limited time only. 
              Add your favorites to cart before they're gone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
              >
                Shop All Sale Items
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-primary text-primary hover:bg-primary/10 px-8"
              >
                View Wishlist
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

export default Sale;
