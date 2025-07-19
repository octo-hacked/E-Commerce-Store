import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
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
  ChevronDown,
} from "lucide-react";

interface NavbarProps {
  cartItemCount?: number;
  onCartOpen?: () => void;
}

const navItems = [
  { name: "Home", href: "#" },
  { name: "Collections", href: "#collections", hasDropdown: true },
  { name: "New Arrivals", href: "#new", badge: "New" },
  { name: "Sale", href: "#sale", badge: "Hot" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export const OptimizedNavbar = ({
  cartItemCount = 0,
  onCartOpen,
}: NavbarProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);
  const navRef = useRef<HTMLElement>(null);

  // Optimized scroll handler with RAF throttling
  const handleScroll = useCallback(() => {
    const currentScrollY = window.scrollY;

    // Update hasScrolled for backdrop blur
    const scrolled = currentScrollY > 50;
    if (scrolled !== hasScrolled) {
      setHasScrolled(scrolled);
    }

    // Direction detection with hysteresis
    const scrollDifference = currentScrollY - lastScrollY.current;

    if (Math.abs(scrollDifference) > 10) {
      const shouldShow = scrollDifference < 0 || currentScrollY < 100;

      if (shouldShow !== isVisible) {
        setIsVisible(shouldShow);
      }

      lastScrollY.current = currentScrollY;
    }

    ticking.current = false;
  }, [hasScrolled, isVisible]);

  // RAF-optimized scroll listener
  const onScroll = useCallback(() => {
    if (!ticking.current) {
      requestAnimationFrame(handleScroll);
      ticking.current = true;
    }
  }, [handleScroll]);

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Scroll listener
  useEffect(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onScroll]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.height = "";
    }

    return () => {
      document.body.style.overflow = "";
      document.body.style.height = "";
    };
  }, [isMenuOpen]);

  // Close handlers
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  // Navigation click handler
  const handleNavClick = useCallback(
    (href: string) => {
      closeMenu();
      if (href.startsWith("#")) {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    },
    [closeMenu],
  );

  return (
    <>
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          hasScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/20 shadow-lg"
            : "bg-transparent"
        }`}
        initial={{ y: 0, opacity: 1 }}
        animate={{
          y: isVisible ? 0 : -100,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{
          duration: 0.3,
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        style={{
          willChange: "transform",
          transform: "translateZ(0)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <motion.div
              className="flex items-center cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-2xl lg:text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                LUXE
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            {!isMobile && (
              <div className="hidden lg:flex items-center space-x-8">
                {navItems.map((item, index) => (
                  <div key={item.name} className="relative group">
                    <motion.button
                      className="relative text-foreground/80 hover:text-primary transition-colors duration-200 font-medium flex items-center gap-1"
                      onClick={() => handleNavClick(item.href)}
                      whileHover={{ y: -1 }}
                      transition={{ duration: 0.2 }}
                    >
                      <span>{item.name}</span>
                      {item.hasDropdown && <ChevronDown className="w-4 h-4" />}

                      {/* Badges */}
                      {item.badge === "Hot" && (
                        <Badge
                          variant="destructive"
                          className="absolute -top-2 -right-4 text-xs px-1.5 py-0.5"
                        >
                          Hot
                        </Badge>
                      )}
                      {item.badge === "New" && (
                        <div className="absolute -top-1 -right-2 w-2 h-2 bg-primary rounded-full animate-pulse" />
                      )}

                      {/* Hover underline */}
                      <motion.div
                        className="absolute bottom-0 left-0 h-0.5 bg-primary"
                        initial={{ width: 0 }}
                        whileHover={{ width: "100%" }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>
                  </div>
                ))}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {/* Search - Desktop */}
              {!isMobile && (
                <motion.button
                  className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200"
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Search className="w-5 h-5" />
                </motion.button>
              )}

              {/* Wishlist - Desktop */}
              {!isMobile && (
                <motion.button
                  className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200 relative"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Heart className="w-5 h-5" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full opacity-80" />
                </motion.button>
              )}

              {/* Cart */}
              <motion.button
                className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200 relative"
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

              {/* User - Desktop */}
              {!isMobile && (
                <motion.button
                  className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="w-5 h-5" />
                </motion.button>
              )}

              {/* Mobile Menu Button */}
              {isMobile && (
                <motion.button
                  className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={isMenuOpen ? "close" : "menu"}
                      initial={{ rotate: -90, opacity: 0 }}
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
              )}
            </div>
          </div>
        </div>

        {/* Desktop Search Bar */}
        <AnimatePresence>
          {isSearchOpen && !isMobile && (
            <motion.div
              className="border-t border-border/20 bg-background/95 backdrop-blur-md"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="relative max-w-md mx-auto">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search luxury products..."
                    className="w-full pl-10 pr-4 py-3 bg-muted/30 border border-border/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 transition-all"
                    autoFocus
                    onBlur={closeSearch}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && isMobile && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            {/* Menu Panel */}
            <motion.div
              className="fixed top-16 left-0 right-0 bottom-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/20"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              <div className="flex flex-col h-full">
                {/* Navigation */}
                <div className="flex-1 overflow-y-auto py-8">
                  <div className="space-y-1 px-6">
                    {navItems.map((item, index) => (
                      <motion.button
                        key={item.name}
                        className="w-full flex items-center justify-between py-4 text-lg font-medium text-foreground hover:text-primary transition-colors border-b border-border/10 last:border-0"
                        onClick={() => handleNavClick(item.href)}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>{item.name}</span>
                        <div className="flex items-center gap-2">
                          {item.badge === "Hot" && (
                            <Badge variant="destructive" className="text-xs">
                              Hot
                            </Badge>
                          )}
                          {item.badge === "New" && (
                            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                          )}
                          {item.hasDropdown && (
                            <ChevronDown className="w-4 h-4" />
                          )}
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Mobile Actions */}
                  <div className="px-6 mt-8 space-y-3">
                    <motion.button
                      className="w-full flex items-center gap-3 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.6 }}
                    >
                      <Search className="w-5 h-5" />
                      <span>Search Products</span>
                    </motion.button>

                    <motion.button
                      className="w-full flex items-center gap-3 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.7 }}
                    >
                      <Heart className="w-5 h-5" />
                      <span>Wishlist</span>
                    </motion.button>

                    <motion.button
                      className="w-full flex items-center gap-3 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.8 }}
                    >
                      <User className="w-5 h-5" />
                      <span>My Account</span>
                    </motion.button>
                  </div>
                </div>

                {/* Footer */}
                <motion.div
                  className="border-t border-border/20 p-6 bg-muted/20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.9 }}
                >
                  <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span>Premium Quality Guaranteed</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
