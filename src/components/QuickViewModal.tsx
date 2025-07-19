import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { X, ShoppingCart, Heart, Eye } from 'lucide-react';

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

interface QuickViewModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal = ({ product, isOpen, onClose }: QuickViewModalProps) => {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/80 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            className="fixed inset-0 flex items-center justify-center p-4 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-card rounded-2xl max-w-4xl w-full max-h-[80vh] overflow-hidden shadow-luxury"
              initial={{ y: 100, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 100, opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center hover:bg-background transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid md:grid-cols-2 gap-8 p-8">
                {/* Images */}
                <div className="space-y-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-muted">
                    <img
                      src={selectedImage === 0 ? product.image : product.altImage}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSelectedImage(0)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === 0 ? 'border-primary' : 'border-border'
                      }`}
                    >
                      <img src={product.image} alt="" className="w-full h-full object-cover" />
                    </button>
                    <button
                      onClick={() => setSelectedImage(1)}
                      className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                        selectedImage === 1 ? 'border-primary' : 'border-border'
                      }`}
                    >
                      <img src={product.altImage} alt="" className="w-full h-full object-cover" />
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                  <div>
                    {product.badge && (
                      <span className="inline-block bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-semibold mb-2">
                        {product.badge}
                      </span>
                    )}
                    <h2 className="text-3xl font-display font-bold text-foreground">
                      {product.name}
                    </h2>
                    <p className="text-muted-foreground text-sm uppercase tracking-wider">
                      {product.category}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-bold text-primary">
                      ${product.price}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xl text-muted-foreground line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>

                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex gap-3">
                    <Button className="flex-1 hero-button">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                    <Button variant="outline" size="icon">
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};