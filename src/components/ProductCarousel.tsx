import { useRef, useState, useEffect, useCallback } from "react";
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
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout>();

  // Detect mobile devices with debounce
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const checkMobile = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 768);
      }, 100);
    };
    
    checkMobile();
    window.addEventListener("resize", checkMobile, { passive: true });
    return () => {
      window.removeEventListener("resize", checkMobile);
      clearTimeout(timeoutId);
    };
  }, []);

  // Optimized scroll button state checker
  const checkScrollButtons = useCallback(() => {
    if (!containerRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
    const maxScroll = scrollWidth - clientWidth;
    
    setCanScrollLeft(scrollLeft > 5); // Small threshold for better UX
    setCanScrollRight(scrollLeft < maxScroll - 5);
  }, []);

  // Initialize scroll states
  useEffect(() => {
    const timer = setTimeout(checkScrollButtons, 200);
    return () => clearTimeout(timer);
  }, [checkScrollButtons]);

  // Optimized scroll functions with smooth behavior
  const scrollLeft = useCallback(() => {
    if (!containerRef.current || !canScrollLeft) return;
    
    const container = containerRef.current;
    const cardWidth = isMobile ? 280 : 320;
    const gap = isMobile ? 16 : 32;
    const scrollAmount = cardWidth + gap;
    
    container.scrollBy({ 
      left: -scrollAmount, 
      behavior: "smooth" 
    });
    
    // Update button states after animation
    setTimeout(checkScrollButtons, 300);
  }, [canScrollLeft, isMobile, checkScrollButtons]);

  const scrollRight = useCallback(() => {
    if (!containerRef.current || !canScrollRight) return;
    
    const container = containerRef.current;
    const cardWidth = isMobile ? 280 : 320;
    const gap = isMobile ? 16 : 32;
    const scrollAmount = cardWidth + gap;
    
    container.scrollBy({ 
      left: scrollAmount, 
      behavior: "smooth" 
    });
    
    // Update button states after animation
    setTimeout(checkScrollButtons, 300);
  }, [canScrollRight, isMobile, checkScrollButtons]);

<<<<<<< HEAD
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
=======
  // Enhanced wheel handling for desktop only
  const handleWheel = useCallback((e: React.WheelEvent) => {
    // Only handle on desktop when hovering
    if (isMobile || !isHovering) return;
    
    const container = containerRef.current;
    if (!container) return;

    // Prevent default page scroll
    e.preventDefault();
    e.stopPropagation();
    
    const deltaY = e.deltaY;
    const deltaX = e.deltaX;
    
    // Use deltaX if available (trackpad horizontal scroll), otherwise convert deltaY
    const scrollAmount = deltaX !== 0 ? deltaX : deltaY;
    
    // Check if we can scroll in the intended direction
    const { scrollLeft, scrollWidth, clientWidth } = container;
    const maxScroll = scrollWidth - clientWidth;
    
    if (scrollAmount > 0 && scrollLeft >= maxScroll - 5) return;
    if (scrollAmount < 0 && scrollLeft <= 5) return;
    
    // Apply smooth scrolling
    container.scrollBy({
      left: scrollAmount * 0.8, // Reduce sensitivity for better control
      behavior: "auto" // Use auto for immediate response
    });
    
    // Debounced button state update
    setIsScrolling(true);
    clearTimeout(scrollTimeoutRef.current);
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
      checkScrollButtons();
    }, 150);
  }, [isMobile, isHovering, checkScrollButtons]);

  // Mouse enter/leave handlers
  const handleMouseEnter = useCallback(() => {
    if (!isMobile) {
      setIsHovering(true);
    }
  }, [isMobile]);

  const handleMouseLeave = useCallback(() => {
    setIsHovering(false);
  }, []);

  // Handle scroll events for button state updates
  const handleScroll = useCallback(() => {
    if (!isScrolling) {
      checkScrollButtons();
    }
  }, [isScrolling, checkScrollButtons]);

  // Touch handling for mobile
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (!isMobile) return;
    
    // Ensure horizontal scrolling on mobile
    const container = containerRef.current;
    if (container) {
      container.style.overflowX = 'auto';
      container.style.overflowY = 'hidden';
    }
  }, [isMobile]);

  return (
    <section className="py-20 bg-background">
>>>>>>> origin/main
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gradient-primary mb-4"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Featured Collection
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Discover our handpicked selection of premium products
          </motion.p>
        </div>

<<<<<<< HEAD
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
=======
        {/* Navigation Buttons - Desktop Only */}
        {!isMobile && (
          <div className="flex justify-center gap-4 mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className="h-12 w-12 rounded-full transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollRight}
              disabled={!canScrollRight}
              className="h-12 w-12 rounded-full transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        )}

        {/* Carousel Container */}
        <div className="relative">
          <div
            ref={containerRef}
            className={`
              carousel-container
              overflow-x-auto 
              overflow-y-hidden
              scrollbar-hide 
              ${isMobile ? 'scroll-smooth' : ''}
              ${isMobile ? 'snap-x snap-mandatory' : ''}
            `}
            onScroll={handleScroll}
            onWheel={handleWheel}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onTouchStart={handleTouchStart}
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className={`
              flex 
              ${isMobile ? 'gap-4' : 'gap-8'} 
              ${isMobile ? 'px-4' : 'px-8'} 
              pb-4
              ${isMobile ? 'w-max' : 'min-w-max'}
            `}>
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
                  className={`
                    flex-shrink-0 
                    ${isMobile ? 'w-[280px] snap-start' : 'w-[320px]'}
                  `}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
>>>>>>> origin/main
          </div>

          {/* Mobile Navigation Indicators */}
          {isMobile && (
            <div className="flex justify-center mt-6 gap-2">
              {products.map((_, index) => (
                <div
                  key={index}
                  className="w-2 h-2 rounded-full bg-muted-foreground/30"
                />
              ))}
            </div>
          )}
        </div>

        {/* Scroll Hints */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
<<<<<<< HEAD
          <p className="text-muted-foreground text-sm">
            <span className="md:hidden">Swipe horizontally to explore more products</span>
            <span className="hidden md:inline">Use buttons or scroll to explore more products</span>
          </p>
=======
          {!isMobile ? (
            <p className="text-muted-foreground text-sm">
              Hover and scroll horizontally or use navigation buttons
            </p>
          ) : (
            <p className="text-muted-foreground text-sm">
              Swipe left or right to explore products
            </p>
          )}
>>>>>>> origin/main
        </motion.div>
      </div>
    </section>
  );
};