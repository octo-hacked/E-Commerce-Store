import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductCard } from "./ProductCard";
import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

const products = [
  {
    id: 1,
    name: "Luxury Leather Handbag",
    price: 599.99,
    originalPrice: 799.99,
    image: product1,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Premium Gold Watch",
    price: 1299.99,
    image: product2,
    badge: "New",
  },
  {
    id: 3,
    name: "Designer Sunglasses",
    price: 299.99,
    originalPrice: 399.99,
    image: product3,
  },
  {
    id: 4,
    name: "Diamond Necklace",
    price: 2499.99,
    image: product4,
    badge: "Limited",
  },
  {
    id: 5,
    name: "Luxury Perfume",
    price: 189.99,
    originalPrice: 249.99,
    image: product5,
  },
  {
    id: 6,
    name: "Silk Scarf",
    price: 129.99,
    image: product6,
    badge: "Trending",
  },
];

export const ProductCarousel = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Initialize scroll button states when component mounts
  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollButtons();
    }, 100); // Small delay to ensure DOM is ready

    return () => clearTimeout(timer);
  }, []);

  const checkScrollButtons = () => {
    if (!containerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    setCanScrollLeft(scrollLeft > 0);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  const scrollLeft = () => {
    if (!containerRef.current) return;
    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 280 : 320; // Match ProductCard min-width
    const gap = isMobile ? 16 : 32; // Match gap-4 md:gap-8 (16px and 32px)
    const scrollAmount = (cardWidth + gap) * 2; // Scroll exactly 2 cards + gaps

    containerRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    setTimeout(checkScrollButtons, 300);
  };

  const scrollRight = () => {
    if (!containerRef.current) return;
    const isMobile = window.innerWidth < 768;
    const cardWidth = isMobile ? 280 : 320; // Match ProductCard min-width
    const gap = isMobile ? 16 : 32; // Match gap-4 md:gap-8 (16px and 32px)
    const scrollAmount = (cardWidth + gap) * 2; // Scroll exactly 2 cards + gaps

    containerRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    setTimeout(checkScrollButtons, 300);
  };

  // Handle wheel events only on desktop to prevent mobile scroll issues
  const handleWheel = (e: React.WheelEvent) => {
    if (!containerRef.current) return;

    // Skip wheel handling on mobile/touch devices
    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    // Only handle if we can actually scroll the carousel
    if (!(canScrollLeft || canScrollRight)) return;

    // Capture ALL scroll events within the carousel section
    e.preventDefault();
    e.stopPropagation();

    // Convert vertical scroll to horizontal movement
    const scrollAmount = e.deltaX !== 0 ? e.deltaX : e.deltaY;

    containerRef.current.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  return (
        <section
          className="py-8 md:py-20 bg-background overflow-hidden"
          onWheel={handleWheel}
        >
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-5xl md:text-6xl font-display font-bold text-gradient-primary mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Featured Collection
          </motion.h2>
          <motion.p
            className="text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover our handpicked selection of premium products
          </motion.p>
        </div>

        {/* Navigation Buttons - Hidden on mobile */}
        <div className="hidden md:flex justify-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollLeft}
            disabled={!canScrollLeft}
            className="h-12 w-12 rounded-full"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollRight}
            disabled={!canScrollRight}
            className="h-12 w-12 rounded-full"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="overflow-x-auto overflow-y-hidden scrollbar-hide product-carousel-container mobile-carousel-fix md:overflow-y-visible"
          onScroll={checkScrollButtons}
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            touchAction: "pan-x", // Allow only horizontal panning on mobile
            height: "auto", // Ensure auto height
            maxHeight: "500px" // Constrain height on mobile to prevent vertical scroll
          }}
        >
          <div
            className="flex gap-4 md:gap-8 px-4 pb-4"
            style={{
              height: "auto",
              alignItems: "flex-start",
              minHeight: "400px", // Ensure consistent height
              maxHeight: "450px" // Prevent overflow on mobile
            }}
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100,
                }}
                className="flex-shrink-0"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Scroll Hint */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <p className="text-muted-foreground text-sm">
            <span className="md:hidden">Swipe horizontally to explore more products</span>
            <span className="hidden md:inline">Use buttons or scroll to explore more products</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};
