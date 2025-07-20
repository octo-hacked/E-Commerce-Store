import { useRef, useState } from "react";
import { useRef, useState } from "react";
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
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const velocity = useMotionValue(0);

  // Create momentum scrolling effect
  const momentum = useTransform(x, (latest) => latest);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let rafId: number;
    let lastTime = 0;
    let lastX = x.get();

    const updateVelocity = (time: number) => {
      if (lastTime) {
        const dt = time - lastTime;
        const dx = x.get() - lastX;
        velocity.set(dx / dt);
      }
      lastTime = time;
      lastX = x.get();
      rafId = requestAnimationFrame(updateVelocity);
    };

    rafId = requestAnimationFrame(updateVelocity);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [x, velocity]);

  const handleDragEnd = () => {
    setIsDragging(false);

    // Add momentum effect
    const currentVelocity = velocity.get();
    const currentX = x.get();

    if (Math.abs(currentVelocity) > 0.1) {
      const finalX = currentX + currentVelocity * 100; // Momentum multiplier

      animate(x, finalX, {
        type: "spring",
        stiffness: 100,
        damping: 20,
        restDelta: 0.01,
      });
    }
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

        {/* Carousel Container */}
        <div
          ref={containerRef}
          className="relative overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <motion.div
            className="flex gap-8 px-4"
            style={{ x }}
            drag="x"
            dragElastic={0.1}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            dragConstraints={{
              left: -(products.length * 340 - window.innerWidth + 100),
              right: 0,
            }}
            whileTap={{ cursor: "grabbing" }}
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
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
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
            ← Drag to explore more products →
          </p>
        </motion.div>
      </div>
    </section>
  );
};
