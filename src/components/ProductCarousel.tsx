import { useRef, useState, useEffect } from "react";
import { motion, useMotionValue } from "framer-motion";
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
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile devices
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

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

  // Enhanced wheel handling for desktop
  const handleWheel = (e: React.WheelEvent) => {
    if (!containerRef.current) return;

    // Only handle wheel events when hovering and not on mobile
    if (isHovering && !isMobile) {
      e.preventDefault();
      e.stopPropagation();
      
      // Convert vertical scroll to horizontal scroll
      const scrollAmount = e.deltaY || e.deltaX;
      
      // Only scroll if we can scroll in that direction
      if ((scrollAmount > 0 && canScrollRight) || (scrollAmount < 0 && canScrollLeft)) {
        containerRef.current.scrollBy({
          left: scrollAmount,
          behavior: "smooth",
        });
        
        // Update button states after scroll
        setTimeout(checkScrollButtons, 100);
      }
    }
  };

  const handleMouseEnter = () => {
    setIsHovering(true);
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <section className="py-20 bg-background overflow-hidden">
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

        {/* Navigation Buttons */}
        <div className="flex justify-center gap-4 mb-8">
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
          className="overflow-x-auto scrollbar-hide relative"
          onScroll={checkScrollButtons}
          onWheel={handleWheel}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-4 md:gap-8 px-4 pb-4 min-w-max">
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
                className="flex-shrink-0 w-[280px] md:w-[320px]"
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
          <p className="text-muted-foreground text-sm hidden md:block">
            Hover and scroll or use buttons to explore more products
          </p>
          <p className="text-muted-foreground text-sm md:hidden">
            Swipe left or right to explore more products
          </p>
        </motion.div>
      </div>
    </section>
  );
};
