import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { Eye, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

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
}

interface GridProductCardProps {
  product: Product;
  index: number;
  onQuickView: (product: Product) => void;
}

export const GridProductCard = ({
  product,
  index,
  onQuickView,
}: GridProductCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cursorStyle, setCursorStyle] = useState<"default" | "magnify">(
    "default",
  );
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    setCursorStyle("magnify");
    // Trigger image flip after a short delay
    setTimeout(() => {
      setIsFlipped(true);
    }, 200);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsFlipped(false);
    setCursorStyle("default");
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickView(product);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Add to cart functionality
    console.log(`Added ${product.name} to cart`);
    // You can add your cart logic here
  };

  return (
    <motion.div
      ref={cardRef}
      className={`group relative bg-card rounded-xl overflow-hidden shadow-lg border border-border hover:shadow-luxury transition-all duration-300 ${
        cursorStyle === "magnify" ? "cursor-zoom-in" : ""
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        type: "spring",
        stiffness: 100,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={{ y: -5 }}
    >
      {/* Product Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-20 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-semibold">
          {product.badge}
        </div>
      )}

      {/* Quick View Button */}
      <motion.button
        className="absolute top-3 right-3 z-20 w-8 h-8 bg-background/80 rounded-full flex items-center justify-center backdrop-blur-sm hover:bg-background transition-colors"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1 : 0.8,
        }}
        transition={{ duration: 0.2 }}
        onClick={handleQuickView}
      >
        <Eye className="w-4 h-4" />
      </motion.button>

      {/* Product Image with Flip Effect */}
      <div className="relative h-48 md:h-64 overflow-hidden">
        <motion.div
          className="w-full h-full relative"
          style={{ transformStyle: "preserve-3d" }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          {/* Front Image */}
          <motion.img
            src={product.image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{ backfaceVisibility: "hidden" }}
          />

          {/* Back Image */}
          <motion.img
            src={product.altImage}
            alt={`${product.name} - alternate view`}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          />
        </motion.div>

        {/* Hover Overlay */}
        <motion.div
          className="absolute inset-0 bg-black/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Product Info */}
      <div className="p-3 md:p-4 space-y-2 md:space-y-3">
        <div className="text-xs text-muted-foreground uppercase tracking-wider">
          {product.category}
        </div>
        <h3 className="text-sm md:text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <div className="flex items-center gap-1 md:gap-2">
          <span className="text-sm md:text-base font-bold text-primary">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-xs md:text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{
            opacity: 1, // Always fully visible on mobile
            y: 0 // Always in position on mobile
          }}
          transition={{ duration: 0.2 }}
        >
          <Button
            onClick={handleAddToCart}
            size="sm"
            className="w-full bg-gradient-to-r from-primary to-amber-500 hover:from-primary/90 hover:to-amber-500/90 text-primary-foreground text-xs md:text-sm py-2 h-8 md:h-9 font-semibold shadow-lg active:scale-95 transition-all duration-200"
          >
            <ShoppingCart className="w-3 h-3 md:w-4 md:h-4 mr-1" />
            Add to Cart
          </Button>
        </motion.div>
      </div>

      {/* Magnifying Glass Cursor Effect */}
      {cursorStyle === "magnify" && (
        <style>
          {`
            .cursor-zoom-in {
              cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cpath d='21 21l-4.35-4.35'/%3E%3Cpath d='8 11h6'/%3E%3Cpath d='11 8v6'/%3E%3C/svg%3E") 12 12, zoom-in;
            }
          `}
        </style>
      )}
    </motion.div>
  );
};
