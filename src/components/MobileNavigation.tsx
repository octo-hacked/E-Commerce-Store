import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  PanInfo,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Home,
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  Heart,
  Package,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Star,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

interface MobileNavProps {
  cartItemCount?: number;
  onCartOpen?: () => void;
}

const menuItems = [
  { icon: <Home className="w-6 h-6" />, label: "Home", href: "#" },
  {
    icon: <Package className="w-6 h-6" />,
    label: "Collections",
    href: "#collections",
  },
  {
    icon: <Star className="w-6 h-6" />,
    label: "New Arrivals",
    href: "#new",
    badge: "New",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    label: "Sale",
    href: "#sale",
    badge: "Hot",
  },
  { icon: <User className="w-6 h-6" />, label: "About", href: "#about" },
  { icon: <Phone className="w-6 h-6" />, label: "Contact", href: "#contact" },
];

const RippleButton = ({
  children,
  onClick,
  className = "",
  disabled = false,
  ...props
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  [key: string]: any;
}) => {
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) return;

    const rect = buttonRef.current?.getBoundingClientRect();
    if (rect) {
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const newRipple = { id: Date.now(), x, y };

      setRipples((prev) => [...prev, newRipple]);

      setTimeout(() => {
        setRipples((prev) =>
          prev.filter((ripple) => ripple.id !== newRipple.id),
        );
      }, 600);
    }

    onClick?.();
  };

  return (
    <motion.button
      ref={buttonRef}
      className={`relative overflow-hidden ${className}`}
      onClick={handleClick}
      disabled={disabled}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.1 }}
      {...props}
    >
      {children}

      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="absolute bg-white/30 rounded-full pointer-events-none"
          style={{
            left: ripple.x - 20,
            top: ripple.y - 20,
            width: 40,
            height: 40,
          }}
          initial={{ scale: 0, opacity: 0.8 }}
          animate={{ scale: 4, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </motion.button>
  );
};

const DrawerMenu = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const dragY = useMotionValue(0);
  const dragOpacity = useTransform(dragY, [0, 300], [1, 0]);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = "100%";
      document.body.style.overflow = "hidden";
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (info.offset.y > 150 || info.velocity.y > 500) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            className="fixed inset-x-0 bottom-0 bg-background border-t rounded-t-3xl z-50 max-h-[80vh] overflow-hidden"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            style={{ y: dragY, opacity: dragOpacity }}
            drag="y"
            dragConstraints={{ top: 0, bottom: 300 }}
            dragElastic={0.2}
            onDragEnd={handleDragEnd}
          >
            {/* Drag Handle */}
            <div className="flex justify-center py-3">
              <div className="w-12 h-1 bg-muted-foreground/30 rounded-full" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-xl font-bold">Menu</h2>
              <RippleButton
                onClick={onClose}
                className="p-2 rounded-full hover:bg-muted"
              >
                <X className="w-6 h-6" />
              </RippleButton>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {/* Profile Section */}
              <motion.div
                className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Welcome Back!</h3>
                    <p className="text-muted-foreground">Premium Member</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="w-3 h-3 text-yellow-400 fill-current"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Menu Items */}
              <div className="p-4">
                {menuItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    <RippleButton
                      className="w-full flex items-center gap-4 p-4 rounded-xl hover:bg-muted/50 transition-colors"
                      onClick={() => {
                        console.log(`Navigate to ${item.label}`);
                        onClose();
                      }}
                    >
                      <div className="text-primary">{item.icon}</div>
                      <span className="flex-1 text-left font-medium">
                        {item.label}
                      </span>
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </RippleButton>
                  </motion.div>
                ))}
              </div>

              {/* Contact Info */}
              <motion.div
                className="mx-4 mb-4 p-4 bg-muted/30 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h4 className="font-semibold mb-3">Contact Us</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    <span>+1 (555) 123-4567</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-primary" />
                    <span>support@luxury.com</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>New York, NY</span>
                  </div>
                </div>
              </motion.div>

              {/* Logout */}
              <motion.div
                className="p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <RippleButton
                  className="w-full flex items-center gap-4 p-4 rounded-xl text-destructive hover:bg-destructive/10 transition-colors"
                  onClick={onClose}
                >
                  <LogOut className="w-6 h-6" />
                  <span className="font-medium">Sign Out</span>
                </RippleButton>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export const MobileNavigation = ({
  cartItemCount = 0,
  onCartOpen,
}: MobileNavProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  // Hide on desktop
  useEffect(() => {
    const checkWidth = () => {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const navItems = [
    { id: "home", icon: <Home className="w-6 h-6" />, label: "Home" },
    { id: "search", icon: <Search className="w-6 h-6" />, label: "Search" },
    {
      id: "cart",
      icon: (
        <div className="relative">
          <ShoppingCart className="w-6 h-6" />
          {cartItemCount > 0 && (
            <motion.div
              className="absolute -top-2 -right-2 bg-destructive text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              {cartItemCount > 9 ? "9+" : cartItemCount}
            </motion.div>
          )}
        </div>
      ),
      label: "Cart",
    },
    { id: "profile", icon: <User className="w-6 h-6" />, label: "Profile" },
    { id: "menu", icon: <Menu className="w-6 h-6" />, label: "Menu" },
  ];

  const handleTabPress = (tabId: string) => {
    setActiveTab(tabId);

    if (tabId === "menu") {
      setIsMenuOpen(true);
    } else if (tabId === "cart") {
      onCartOpen?.();
    } else {
      // Handle other navigation
      console.log(`Navigate to ${tabId}`);
    }
  };

  return (
    <>
      {/* Sticky Bottom Navigation - Mobile Only */}
      <motion.div
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-background/95 backdrop-blur-md border-t"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <div className="flex items-center justify-around py-2 safe-area-inset-bottom">
          {navItems.map((item) => (
            <RippleButton
              key={item.id}
              className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all duration-200 ${
                activeTab === item.id
                  ? "text-primary bg-primary/10"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => handleTabPress(item.id)}
            >
              <motion.div
                animate={{
                  scale: activeTab === item.id ? 1.1 : 1,
                  y: activeTab === item.id ? -2 : 0,
                }}
                transition={{ duration: 0.2 }}
              >
                {item.icon}
              </motion.div>
              <motion.span
                className="text-xs font-medium"
                animate={{
                  opacity: activeTab === item.id ? 1 : 0.7,
                }}
                transition={{ duration: 0.2 }}
              >
                {item.label}
              </motion.span>
            </RippleButton>
          ))}
        </div>
      </motion.div>

      {/* Add bottom padding to main content on mobile */}
      <div className="md:hidden h-20" />

      {/* Drawer Menu */}
      <DrawerMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </>
  );
};
