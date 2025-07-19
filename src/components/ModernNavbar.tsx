import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Heart,
  Star,
  Phone,
  Mail,
  Instagram,
  Twitter,
  Facebook,
} from "lucide-react";

interface NavbarProps {
  cartItemCount?: number;
  onCartOpen?: () => void;
}

const navItems = [
  { name: "Home", href: "#" },
  { name: "Collections", href: "#collections" },
  { name: "New Arrivals", href: "#new" },
  { name: "Sale", href: "#sale" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export const ModernNavbar = ({
  cartItemCount = 0,
  onCartOpen,
}: NavbarProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const lastScrollY = useRef(0);

  const { scrollY } = useScroll();

  // Handle scroll direction and visibility
  useMotionValueEvent(scrollY, "change", (latest) => {
    const direction = latest > lastScrollY.current ? "down" : "up";
    const isScrollingDown = direction === "down";

    // Set hasScrolled state for backdrop blur effect
    setHasScrolled(latest > 50);

    // Only hide/show if we've scrolled more than 100px and not at the very top
    if (Math.abs(latest - lastScrollY.current) > 100) {
      if (isScrollingDown && latest > 200) {
        setIsVisible(false);
      } else if (!isScrollingDown) {
        setIsVisible(true);
      }
    }

    lastScrollY.current = latest;
  });

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      setIsMenuOpen(false);
      setIsSearchOpen(false);
    };

    if (isMenuOpen || isSearchOpen) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen, isSearchOpen]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hasScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/20"
            : "bg-transparent"
        }`}
        initial={{ y: 0 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.25, 0.46, 0.45, 0.94], // Custom easing for smooth feel
        }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-2xl lg:text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                LUXE
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="relative text-foreground/80 hover:text-primary transition-colors duration-200 font-medium"
                  whileHover={{ scale: 1.05 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  {item.name}
                  {item.name === "Sale" && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-2 -right-2 text-xs px-1.5 py-0.5"
                    >
                      Hot
                    </Badge>
                  )}
                  {item.name === "New Arrivals" && (
                    <motion.div
                      className="absolute -top-1 -right-1"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full" />
                    </motion.div>
                  )}
                </motion.a>
              ))}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Search */}
              <motion.button
                className="p-2 rounded-full hover:bg-muted/50 transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-5 h-5" />
              </motion.button>

              {/* Wishlist */}
              <motion.button
                className="p-2 rounded-full hover:bg-muted/50 transition-colors relative"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart className="w-5 h-5" />
                <motion.div
                  className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"
                  animate={{ scale: [0, 1] }}
                  transition={{ duration: 0.3, delay: 0.5 }}
                />
              </motion.button>

              {/* Cart */}
              <motion.button
                className="p-2 rounded-full hover:bg-muted/50 transition-colors relative"
                onClick={onCartOpen}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <motion.span
                    className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500 }}
                  >
                    {cartItemCount > 9 ? "9+" : cartItemCount}
                  </motion.span>
                )}
              </motion.button>

              {/* User Account */}
              <motion.button
                className="p-2 rounded-full hover:bg-muted/50 transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <User className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <motion.button
              className="lg:hidden p-2 rounded-full hover:bg-muted/50 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={isMenuOpen ? "close" : "menu"}
                  initial={{ rotate: 0, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {isMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <AnimatePresence>
          {isSearchOpen && (
            <motion.div
              className="border-t border-border/20 bg-background/95 backdrop-blur-md"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="container mx-auto px-4 py-4">
                <div className="relative max-w-md mx-auto">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search luxury products..."
                    className="w-full pl-10 pr-4 py-3 bg-muted/50 border border-border/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    autoFocus
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="lg:hidden fixed top-16 left-0 right-0 bottom-0 z-50 bg-background border-t border-border/20"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              {/* Navigation Items */}
              <div className="flex-1 overflow-y-auto py-8">
                <div className="space-y-6 px-6">
                  {navItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="flex items-center justify-between py-3 text-lg font-medium text-foreground hover:text-primary transition-colors"
                      onClick={() => setIsMenuOpen(false)}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>{item.name}</span>
                      {item.name === "Sale" && (
                        <Badge variant="destructive" className="text-xs">
                          Hot
                        </Badge>
                      )}
                      {item.name === "New Arrivals" && (
                        <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                      )}
                    </motion.a>
                  ))}
                </div>

                {/* Mobile Actions */}
                <div className="px-6 mt-8 space-y-4">
                  <motion.button
                    className="w-full flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                  >
                    <Search className="w-5 h-5" />
                    <span>Search Products</span>
                  </motion.button>

                  <motion.button
                    className="w-full flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 }}
                  >
                    <Heart className="w-5 h-5" />
                    <span>Wishlist</span>
                  </motion.button>

                  <motion.button
                    className="w-full flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => {
                      onCartOpen?.();
                      setIsMenuOpen(false);
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 }}
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingCart className="w-5 h-5" />
                      <span>Shopping Cart</span>
                    </div>
                    {cartItemCount > 0 && (
                      <Badge variant="default" className="bg-primary">
                        {cartItemCount}
                      </Badge>
                    )}
                  </motion.button>

                  <motion.button
                    className="w-full flex items-center gap-3 p-4 bg-muted/50 rounded-lg hover:bg-muted transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.9 }}
                  >
                    <User className="w-5 h-5" />
                    <span>My Account</span>
                  </motion.button>
                </div>
              </div>

              {/* Footer */}
              <motion.div
                className="border-t border-border/20 p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 1 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <motion.a
                      href="#"
                      className="p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
                      whileTap={{ scale: 0.95 }}
                    >
                      <Instagram className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href="#"
                      className="p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
                      whileTap={{ scale: 0.95 }}
                    >
                      <Twitter className="w-4 h-4" />
                    </motion.a>
                    <motion.a
                      href="#"
                      className="p-2 rounded-full bg-muted/50 hover:bg-muted transition-colors"
                      whileTap={{ scale: 0.95 }}
                    >
                      <Facebook className="w-4 h-4" />
                    </motion.a>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Star className="w-3 h-3 text-yellow-400 fill-current" />
                    <span>Luxury Certified</span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground text-center">
                  © 2024 LUXE. Premium Quality Guaranteed.
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
