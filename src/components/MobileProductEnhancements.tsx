import { useState, useRef } from "react";
import { motion, PanInfo, useMotionValue, useTransform } from "framer-motion";
import { TouchGestureHandler, SwipeableCard } from "./TouchGestureHandler";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  ShoppingCart,
  Share2,
  Eye,
  Trash2,
  Star,
  Plus,
  Minus,
} from "lucide-react";

interface MobileProductCardProps {
  product: {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    image: string;
    altImage?: string;
    rating?: number;
    reviews?: number;
    badge?: string;
    inStock?: boolean;
  };
  onAddToCart?: (product: any) => void;
  onQuickView?: (product: any) => void;
  onToggleWishlist?: (product: any) => void;
  onShare?: (product: any) => void;
  enableSwipeActions?: boolean;
}

export const MobileProductCard = ({
  product,
  onAddToCart,
  onQuickView,
  onToggleWishlist,
  onShare,
  enableSwipeActions = true,
}: MobileProductCardProps) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const images = product.altImage
    ? [product.image, product.altImage]
    : [product.image];

  const handleSwipeLeft = () => {
    onToggleWishlist?.(product);
    setIsWishlisted(!isWishlisted);
  };

  const handleSwipeRight = () => {
    onAddToCart?.(product);
  };

  const handleDoubleTap = () => {
    setIsWishlisted(!isWishlisted);
    onToggleWishlist?.(product);
  };

  const handleImageSwipe = () => {
    if (images.length > 1) {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }
  };

  const cardContent = (
    <div className="bg-card border rounded-xl overflow-hidden shadow-sm">
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden">
        <TouchGestureHandler
          onSwipeLeft={handleImageSwipe}
          onSwipeRight={handleImageSwipe}
          onDoubleTap={handleDoubleTap}
          className="w-full h-full"
        >
          <motion.img
            key={currentImage}
            src={images[currentImage]}
            alt={product.name}
            className="w-full h-full object-cover"
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          />
        </TouchGestureHandler>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.badge && (
            <Badge
              variant="secondary"
              className="bg-primary text-primary-foreground"
            >
              {product.badge}
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive">Out of Stock</Badge>
          )}
        </div>

        {/* Image indicators */}
        {images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex gap-1">
            {images.map((_, index) => (
              <div
                key={index}
                className={`w-2 h-2 rounded-full ${
                  index === currentImage ? "bg-white" : "bg-white/50"
                }`}
              />
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <motion.button
            className={`p-2 rounded-full backdrop-blur-sm ${
              isWishlisted
                ? "bg-red-500 text-white"
                : "bg-white/80 text-foreground"
            }`}
            onClick={() => {
              setIsWishlisted(!isWishlisted);
              onToggleWishlist?.(product);
            }}
            whileTap={{ scale: 0.9 }}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </motion.button>

          <motion.button
            className="p-2 rounded-full bg-white/80 backdrop-blur-sm text-foreground"
            onClick={() => onShare?.(product)}
            whileTap={{ scale: 0.9 }}
          >
            <Share2 className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Quick View on Long Press */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onQuickView?.(product)}
            className="backdrop-blur-sm"
          >
            <Eye className="w-4 h-4 mr-2" />
            Quick View
          </Button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-1 line-clamp-1">
          {product.name}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(product.rating!)
                      ? "text-yellow-400 fill-current"
                      : "text-muted-foreground"
                  }`}
                />
              ))}
            </div>
            {product.reviews && (
              <span className="text-xs text-muted-foreground">
                ({product.reviews})
              </span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-primary">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2">
          {/* Quantity Selector */}
          <div className="flex items-center border rounded-lg">
            <motion.button
              className="p-2"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              whileTap={{ scale: 0.9 }}
              disabled={quantity <= 1}
            >
              <Minus className="w-3 h-3" />
            </motion.button>
            <span className="px-3 py-1 text-sm font-semibold min-w-[40px] text-center">
              {quantity}
            </span>
            <motion.button
              className="p-2"
              onClick={() => setQuantity(quantity + 1)}
              whileTap={{ scale: 0.9 }}
            >
              <Plus className="w-3 h-3" />
            </motion.button>
          </div>

          {/* Add to Cart */}
          <Button
            className="flex-1"
            onClick={() => onAddToCart?.(product)}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );

  if (enableSwipeActions) {
    return (
      <SwipeableCard
        onSwipeLeft={handleSwipeLeft}
        onSwipeRight={handleSwipeRight}
        leftAction={{
          icon: <Heart className="w-6 h-6" />,
          color: "#ef4444",
          label: "Wishlist",
        }}
        rightAction={{
          icon: <ShoppingCart className="w-6 h-6" />,
          color: "#22c55e",
          label: "Add to Cart",
        }}
        className="mx-2"
      >
        {cardContent}
      </SwipeableCard>
    );
  }

  return cardContent;
};

// Mobile Cart Item with swipe to delete
interface MobileCartItemProps {
  item: {
    id: number;
    name: string;
    price: number;
    image: string;
    quantity: number;
    color?: string;
    size?: string;
  };
  onUpdateQuantity: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

export const MobileCartItem = ({
  item,
  onUpdateQuantity,
  onRemove,
}: MobileCartItemProps) => {
  const handleSwipeLeft = () => {
    onRemove(item.id);
  };

  return (
    <SwipeableCard
      onSwipeLeft={handleSwipeLeft}
      leftAction={{
        icon: <Trash2 className="w-6 h-6" />,
        color: "#ef4444",
        label: "Delete",
      }}
      className="mb-3"
    >
      <motion.div
        className="flex items-center gap-4 p-4 bg-card border rounded-lg"
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
      >
        <TouchGestureHandler
          onDoubleTap={() => onRemove(item.id)}
          className="flex-shrink-0"
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-16 h-16 object-cover rounded-md"
          />
        </TouchGestureHandler>

        <div className="flex-1 min-w-0">
          <h4 className="font-semibold truncate">{item.name}</h4>
          <div className="flex gap-2 text-sm text-muted-foreground">
            {item.color && <span>Color: {item.color}</span>}
            {item.size && <span>Size: {item.size}</span>}
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="font-bold text-primary">
              ${(item.price * item.quantity).toFixed(2)}
            </span>

            <div className="flex items-center border rounded-lg">
              <motion.button
                className="p-2"
                onClick={() =>
                  onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                }
                whileTap={{ scale: 0.9 }}
                disabled={item.quantity <= 1}
              >
                <Minus className="w-3 h-3" />
              </motion.button>
              <span className="px-3 py-1 text-sm font-semibold min-w-[40px] text-center">
                {item.quantity}
              </span>
              <motion.button
                className="p-2"
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                whileTap={{ scale: 0.9 }}
              >
                <Plus className="w-3 h-3" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </SwipeableCard>
  );
};

// Mobile-optimized image gallery
interface MobileImageGalleryProps {
  images: string[];
  className?: string;
}

export const MobileImageGallery = ({
  images,
  className = "",
}: MobileImageGalleryProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-200, 0, 200], [0.5, 1, 0.5]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    const threshold = 50;

    if (info.offset.x > threshold && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else if (info.offset.x < -threshold && currentIndex < images.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="flex"
        animate={{ x: `-${currentIndex * 100}%` }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        onDragEnd={handleDragEnd}
        style={{ x, opacity }}
      >
        {images.map((image, index) => (
          <div key={index} className="w-full flex-shrink-0">
            <img
              src={image}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </motion.div>

      {/* Indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <motion.button
            key={index}
            className={`w-2 h-2 rounded-full ${
              index === currentIndex ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrentIndex(index)}
            whileTap={{ scale: 0.8 }}
          />
        ))}
      </div>
    </div>
  );
};
