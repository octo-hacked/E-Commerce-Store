import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useIsMobile } from "@/hooks/use-mobile";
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
  { name: "Home", href: "/", id: "home" },
  {
    name: "Collections",
    href: "/collections",
    id: "collections",
    hasDropdown: true,
  },
  { name: "New Arrivals", href: "/new-arrivals", id: "new", badge: "New" },
  { name: "Sale", href: "/sale", id: "sale", badge: "Hot" },
  { name: "About", href: "/about", id: "about" },
  { name: "Contact", href: "/contact", id: "contact" },
] as const;

// Memoized components for better performance
const Logo = ({ onClick }: { onClick?: () => void }) => (
  <motion.div
    className="flex items-center select-none"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    transition={{ duration: 0.15, ease: "easeOut" }}
  >
    <div className="text-2xl lg:text-3xl font-display font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
      LUXE
    </div>
  </motion.div>
);

const CartButton = ({
  count,
  onClick,
}: {
  count: number;
  onClick?: () => void;
}) => (
  <motion.button
    className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200 relative"
    onClick={onClick}
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.95 }}
    transition={{ duration: 0.15 }}
  >
    <ShoppingCart className="w-5 h-5" />
    {count > 0 && (
      <motion.span
        className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      >
        {count > 9 ? "9+" : count}
      </motion.span>
    )}
  </motion.button>
);

const NavItem = ({
  item,
  onClick,
}: {
  item: (typeof navItems)[0];
  onClick: (href: string) => void;
}) => (
  <div className="relative group">
    <motion.button
      className="relative text-foreground/80 hover:text-primary transition-colors duration-200 font-medium flex items-center gap-1 navbar-item pr-6"
      onClick={() => onClick(item.href)}
      whileHover={{ y: -1 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
    >
      <span>{item.name}</span>
      {item.hasDropdown && <ChevronDown className="w-4 h-4" />}

      {/* Badges */}
      {item.badge === "Hot" && (
        <Badge
          variant="destructive"
          className="absolute -top-2 -right-8 text-xs px-1.5 py-0.5 whitespace-nowrap z-10"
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
        transition={{ duration: 0.25, ease: "easeOut" }}
      />
    </motion.button>
  </div>
);

export const UltraNavbar = ({ cartItemCount = 0, onCartOpen }: NavbarProps) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Simple scroll handling for show/hide navbar
  useEffect(() => {
    let lastScrollY = 0;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setHasScrolled(currentScrollY > 50);

      if (currentScrollY < 60) {
        setIsVisible(true);
      } else {
        setIsVisible(currentScrollY < lastScrollY);
      }

      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(handleScroll);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Mobile detection with debounce
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const checkMobile = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsMobile(window.innerWidth < 1024);
      }, 150);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => {
      window.removeEventListener("resize", checkMobile);
      clearTimeout(timeoutId);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
    };
  }, [isMenuOpen]);

  // Memoized handlers
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);
  const toggleSearch = useCallback(() => setIsSearchOpen((prev) => !prev), []);

  const navigate = useNavigate();

  const handleNavClick = useCallback(
    (href: string) => {
      closeMenu();
      if (href.startsWith("#")) {
        const element = document.querySelector(href);
        element?.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(href);
      }
    },
    [closeMenu, navigate],
  );

  // Memoized navigation items
  const navigationItems = useMemo(
    () =>
      navItems.map((item) => (
        <NavItem key={item.id} item={item} onClick={handleNavClick} />
      )),
    [handleNavClick],
  );

  // Animation variants
  const navVariants = {
    visible: { y: 0, opacity: 1 },
    hidden: { y: -100, opacity: 0 },
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 scroll-responsive navbar-mobile-hide ${
          hasScrolled
            ? "bg-background/95 backdrop-blur-md border-b border-border/20 shadow-lg navbar-backdrop"
            : "bg-transparent"
        }`}
        variants={navVariants}
        animate={isVisible ? "visible" : "hidden"}
        transition={{
          duration: 0.2, // Reduced from 0.3 to 0.2 for faster response
          ease: [0.25, 0.46, 0.45, 0.94],
        }}
        data-navbar
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Logo onClick={() => handleNavClick("#")} />

            {/* Desktop Navigation */}
            {!isMobile && (
              <div className="hidden lg:flex items-center space-x-10">
                {navigationItems}
              </div>
            )}

            {/* Actions */}
            <div className="flex items-center space-x-3">
              {/* Desktop Actions */}
              {!isMobile && (
                <>
                  <motion.button
                    className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200"
                    onClick={toggleSearch}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Search className="w-5 h-5" />
                  </motion.button>

                  <motion.button
                    className="p-2 rounded-full hover:bg-muted/50 transition-colors duration-200 relative"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Heart className="w-5 h-5" />
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full opacity-80" />
                  </motion.button>
                </>
              )}

              {/* Cart */}
              <CartButton count={cartItemCount} onClick={onCartOpen} />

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
                  onClick={toggleMenu}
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
              transition={{ duration: 0.3, ease: "easeOut" }}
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
              className="fixed top-16 left-0 right-0 bottom-0 z-50 bg-background/95 backdrop-blur-md border-t border-border/20 mobile-menu"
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
                        key={item.id}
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
                    {[
                      { icon: Search, label: "Search Products" },
                      { icon: Heart, label: "Wishlist" },
                      { icon: User, label: "My Account" },
                    ].map(({ icon: Icon, label }, index) => (
                      <motion.button
                        key={label}
                        className="w-full flex items-center gap-3 p-4 bg-muted/30 rounded-xl hover:bg-muted/50 transition-colors"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.6 + index * 0.1 }}
                      >
                        <Icon className="w-5 h-5" />
                        <span>{label}</span>
                      </motion.button>
                    ))}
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
