import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ZoomIn,
  Heart,
  Share2,
  Star,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  Shield,
  RotateCcw,
} from "lucide-react";

// Mock product data
const productData = {
  id: 1,
  name: "Premium Luxury Watch",
  price: 2499.99,
  originalPrice: 3199.99,
  rating: 4.8,
  reviews: 247,
  description:
    "Crafted with precision and elegance, this luxury timepiece features a Swiss movement, sapphire crystal glass, and premium leather strap. A perfect blend of traditional craftsmanship and modern sophistication.",
  images: [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=600&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1495856458515-0637185db551?w=600&h=600&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=600&h=600&fit=crop&auto=format",
  ],
  colors: [
    { name: "Black", value: "#000000", available: true },
    { name: "Silver", value: "#C0C0C0", available: true },
    { name: "Gold", value: "#FFD700", available: false },
    { name: "Rose Gold", value: "#E8B4A0", available: true },
  ],
  sizes: [
    { name: "38mm", available: true },
    { name: "42mm", available: true },
    { name: "45mm", available: false },
  ],
  inStock: true,
  stockCount: 12,
};

const reviews = [
  {
    id: 1,
    author: "John D.",
    rating: 5,
    comment:
      "Absolutely stunning watch. The craftsmanship is exceptional and it feels luxurious.",
    date: "2 weeks ago",
  },
  {
    id: 2,
    author: "Sarah M.",
    rating: 5,
    comment:
      "Perfect gift for my husband. He loves the elegant design and quality.",
    date: "1 month ago",
  },
  {
    id: 3,
    author: "Mike R.",
    rating: 4,
    comment:
      "Great watch, though the strap could be a bit more comfortable for long wear.",
    date: "3 weeks ago",
  },
];

const specifications = {
  Movement: "Swiss Automatic",
  "Case Material": "Stainless Steel",
  "Case Diameter": "42mm",
  "Water Resistance": "100m",
  Crystal: "Sapphire",
  "Strap Material": "Genuine Leather",
  "Power Reserve": "48 hours",
  Warranty: "2 Years International",
};

const faqs = [
  {
    question: "Is this watch water resistant?",
    answer:
      "Yes, this watch has a water resistance rating of 100m, suitable for swimming and water sports.",
  },
  {
    question: "What's included in the box?",
    answer:
      "The watch comes with original packaging, warranty card, instruction manual, and an additional leather strap.",
  },
  {
    question: "Can I change the strap?",
    answer:
      "Yes, the watch features standard lug width allowing you to easily change straps.",
  },
  {
    question: "What's the warranty period?",
    answer:
      "This watch comes with a 2-year international manufacturer warranty.",
  },
];

export const ProductPageSection = () => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [touchStart, setTouchStart] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentPrice, setCurrentPrice] = useState(productData.price);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [galleryHeight, setGalleryHeight] = useState(0);
  const [detailsHeight, setDetailsHeight] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Calculate section heights for better scroll sync
  useEffect(() => {
    const calculateHeights = () => {
      if (galleryRef.current && detailsRef.current && !isMobile) {
        const galleryRect = galleryRef.current.getBoundingClientRect();
        const detailsRect = detailsRef.current.getBoundingClientRect();
        setGalleryHeight(galleryRect.height);
        setDetailsHeight(detailsRect.height);
      }
    };

    calculateHeights();
    window.addEventListener("resize", calculateHeights);
    return () => window.removeEventListener("resize", calculateHeights);
  }, [isMobile]);

  // Optimize scroll performance on mobile
  useEffect(() => {
    if (isMobile && containerRef.current) {
      const container = containerRef.current;
      container.style.scrollBehavior = "smooth";
      container.style.transform = "translateZ(0)";
      container.style.backfaceVisibility = "hidden";
      container.style.perspective = "1000px";
    }
  }, [isMobile]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  // Calculate scroll distance based on height difference for natural flow
  const heightDifference = Math.max(0, detailsHeight - galleryHeight);
  const maxScroll = isMobile ? 0 : Math.min(heightDifference, 300); // Cap at 300px for smoothness

  const imageY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.8, 1],
    [
      0,
      isMobile ? 0 : -maxScroll * 0.3,
      isMobile ? 0 : -maxScroll * 0.8,
      isMobile ? 0 : -maxScroll,
    ],
  );

  // Handle mouse movement for zoom
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imageRef.current) return;
    const rect = imageRef.current.getBoundingClientRect();
    setMousePosition({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  // Handle touch gestures for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return;
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart - touchEnd;

    if (Math.abs(diff) > 50) {
      if (diff > 0 && selectedImage < productData.images.length - 1) {
        setSelectedImage(selectedImage + 1);
      } else if (diff < 0 && selectedImage > 0) {
        setSelectedImage(selectedImage - 1);
      }
    }
  };

  // Price animation when variant changes
  useEffect(() => {
    const basePrice = productData.price;
    const colorMultiplier =
      selectedColor === 2 ? 1.2 : selectedColor === 3 ? 1.1 : 1;
    const sizeMultiplier =
      selectedSize === 2 ? 1.15 : selectedSize === 1 ? 1.05 : 1;

    const newPrice = basePrice * colorMultiplier * sizeMultiplier;
    setCurrentPrice(newPrice);
  }, [selectedColor, selectedSize]);

  // Add to cart with animation
  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsAddingToCart(false);
  };

  return (
    <section
      ref={containerRef}
      className="py-20 bg-background product-page-section"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-20">
          {/* Sticky Image Gallery */}
          <motion.div
            ref={galleryRef}
            className={`product-image-gallery ${isMobile ? "relative" : "relative"}`}
            style={{
              y: isMobile ? 0 : imageY,
              willChange: isMobile ? "auto" : "transform",
              position: isMobile ? "relative" : "sticky",
              top: isMobile ? "auto" : "2rem",
              alignSelf: "start",
            }}
          >
            {/* Main Image */}
            <div
              ref={imageRef}
              className="relative aspect-square mb-6 overflow-hidden rounded-lg bg-muted cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <motion.img
                src={productData.images[selectedImage]}
                alt={productData.name}
                className="w-full h-full object-cover"
                animate={{
                  scale: isZoomed ? 2 : 1,
                  transformOrigin: `${mousePosition.x}% ${mousePosition.y}%`,
                }}
                transition={{ duration: 0.3 }}
              />

              {/* Zoom indicator */}
              <AnimatePresence>
                {isZoomed && (
                  <motion.div
                    className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <ZoomIn className="w-4 h-4" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation arrows for mobile */}
              <div className="absolute inset-y-0 left-0 flex items-center lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/80 backdrop-blur-sm"
                  onClick={() =>
                    setSelectedImage(Math.max(0, selectedImage - 1))
                  }
                  disabled={selectedImage === 0}
                >
                  ←
                </Button>
              </div>
              <div className="absolute inset-y-0 right-0 flex items-center lg:hidden">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-white/80 backdrop-blur-sm"
                  onClick={() =>
                    setSelectedImage(
                      Math.min(
                        productData.images.length - 1,
                        selectedImage + 1,
                      ),
                    )
                  }
                  disabled={selectedImage === productData.images.length - 1}
                >
                  →
                </Button>
              </div>
            </div>

            {/* Image Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {productData.images.map((image, index) => (
                <motion.button
                  key={index}
                  className={`aspect-square rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent"
                  }`}
                  onClick={() => setSelectedImage(index)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    src={image}
                    alt={`${productData.name} view ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Product Details */}
          <div ref={detailsRef} className="space-y-8 product-details">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">New Arrival</Badge>
                <Badge variant="outline">Limited Edition</Badge>
              </div>

              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">
                {productData.name}
              </h1>

              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(productData.rating)
                          ? "text-yellow-400 fill-current"
                          : "text-muted-foreground"
                      }`}
                    />
                  ))}
                  <span className="text-sm text-muted-foreground ml-2">
                    ({productData.reviews} reviews)
                  </span>
                </div>
              </div>

              {/* Animated Price */}
              <div className="flex items-center gap-4 mb-6">
                <motion.span
                  key={currentPrice}
                  className="text-3xl font-bold text-primary"
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  ${currentPrice.toFixed(2)}
                </motion.span>
                {productData.originalPrice && (
                  <span className="text-xl text-muted-foreground line-through">
                    ${productData.originalPrice}
                  </span>
                )}
                <Badge variant="destructive">
                  Save ${(productData.originalPrice! - currentPrice).toFixed(2)}
                </Badge>
              </div>

              <p className="text-lg text-muted-foreground leading-relaxed">
                {productData.description}
              </p>
            </div>

            {/* Color Selector */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Color</h3>
              <div className="flex gap-3">
                {productData.colors.map((color, index) => (
                  <motion.button
                    key={index}
                    className={`relative w-12 h-12 rounded-full border-2 ${
                      selectedColor === index
                        ? "border-primary border-4"
                        : "border-muted"
                    } ${!color.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    style={{ backgroundColor: color.value }}
                    onClick={() => color.available && setSelectedColor(index)}
                    disabled={!color.available}
                    whileHover={color.available ? { scale: 1.1 } : {}}
                    whileTap={color.available ? { scale: 0.95 } : {}}
                  >
                    {selectedColor === index && (
                      <motion.div
                        className="absolute inset-2 rounded-full border-2 border-white"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    {!color.available && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-8 h-0.5 bg-red-500 transform rotate-45" />
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Selected: {productData.colors[selectedColor].name}
              </p>
            </div>

            {/* Size Selector */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Size</h3>
              <div className="flex gap-3">
                {productData.sizes.map((size, index) => (
                  <motion.button
                    key={index}
                    className={`px-6 py-3 border rounded-md transition-all ${
                      selectedSize === index
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-muted hover:border-primary"
                    } ${!size.available ? "opacity-50 cursor-not-allowed" : ""}`}
                    onClick={() => size.available && setSelectedSize(index)}
                    disabled={!size.available}
                    whileHover={size.available ? { scale: 1.05 } : {}}
                    whileTap={size.available ? { scale: 0.95 } : {}}
                  >
                    {size.name}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quantity</h3>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                  >
                    <Minus className="w-4 h-4" />
                  </Button>
                  <span className="px-4 py-2 min-w-[60px] text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setQuantity(
                        Math.min(productData.stockCount, quantity + 1),
                      )
                    }
                    disabled={quantity >= productData.stockCount}
                  >
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <span className="text-sm text-muted-foreground">
                  {productData.stockCount} in stock
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <Button
                className="flex-1 relative overflow-hidden"
                size="lg"
                onClick={handleAddToCart}
                disabled={isAddingToCart}
              >
                <AnimatePresence mode="wait">
                  {isAddingToCart ? (
                    <motion.div
                      key="loading"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      Adding to Cart...
                    </motion.div>
                  ) : (
                    <motion.div
                      key="default"
                      className="flex items-center gap-2"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Add to Cart
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Confetti effect */}
                <AnimatePresence>
                  {isAddingToCart && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-white rounded-full"
                          initial={{
                            x: "50%",
                            y: "50%",
                            scale: 0,
                          }}
                          animate={{
                            x: `${50 + (Math.random() - 0.5) * 200}%`,
                            y: `${50 + (Math.random() - 0.5) * 200}%`,
                            scale: [0, 1, 0],
                          }}
                          transition={{
                            duration: 1,
                            delay: i * 0.1,
                            ease: "easeOut",
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={isWishlisted ? "text-red-500 border-red-500" : ""}
              >
                <motion.div
                  animate={{ scale: isWishlisted ? [1, 1.2, 1] : 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <Heart
                    className={`w-5 h-5 ${isWishlisted ? "fill-current" : ""}`}
                  />
                </motion.div>
              </Button>

              <Button variant="outline" size="lg">
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Product Features */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-b">
              <div className="text-center">
                <Truck className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">Free Shipping</p>
                <p className="text-xs text-muted-foreground">
                  On orders over $200
                </p>
              </div>
              <div className="text-center">
                <Shield className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">2-Year Warranty</p>
                <p className="text-xs text-muted-foreground">Full coverage</p>
              </div>
              <div className="text-center">
                <RotateCcw className="w-8 h-8 mx-auto mb-2 text-primary" />
                <p className="text-sm font-medium">30-Day Returns</p>
                <p className="text-xs text-muted-foreground">
                  No questions asked
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Tabs Section */}
        <div className="mt-20">
          <Tabs defaultValue="reviews" className="w-full">
            <div className="sticky top-0 bg-background/95 backdrop-blur-sm z-10 py-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="reviews">
                  Reviews ({productData.reviews})
                </TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="faq">FAQ</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="reviews" className="mt-8">
              <div className="space-y-6">
                {reviews.map((review) => (
                  <motion.div
                    key={review.id}
                    className="border rounded-lg p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold">{review.author}</h4>
                        <div className="flex items-center gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-muted-foreground"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {review.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground">{review.comment}</p>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="specifications" className="mt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(specifications).map(([key, value], index) => (
                  <motion.div
                    key={key}
                    className="flex justify-between items-center py-3 border-b"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <span className="font-medium">{key}</span>
                    <span className="text-muted-foreground">{value}</span>
                  </motion.div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="faq" className="mt-8">
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    className="border rounded-lg p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <h4 className="font-semibold mb-2">{faq.question}</h4>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
};
