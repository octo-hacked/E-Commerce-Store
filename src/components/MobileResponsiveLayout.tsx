import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MobileNavigation } from "./MobileNavigation";
import { TouchGestureHandler, PullToRefresh } from "./TouchGestureHandler";

interface MobileResponsiveLayoutProps {
  children: React.ReactNode;
  enablePullToRefresh?: boolean;
  onRefresh?: () => Promise<void>;
  cartItemCount?: number;
  onCartOpen?: () => void;
}

export const MobileResponsiveLayout = ({
  children,
  enablePullToRefresh = false,
  onRefresh,
  cartItemCount = 0,
  onCartOpen,
}: MobileResponsiveLayoutProps) => {
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

    const { scrollY } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Hide navigation on scroll down, show on scroll up
  const navY = useTransform(scrollY, [0, 100], [0, 100]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Add mobile viewport meta tag
  useEffect(() => {
    const metaViewport = document.querySelector('meta[name="viewport"]');
    if (metaViewport) {
      metaViewport.setAttribute(
        "content",
        "width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover",
      );
    }
  }, []);

  // Prevent zoom on input focus
  useEffect(() => {
    if (isMobile) {
      const preventZoom = (e: Event) => {
        const target = e.target as HTMLElement;
        if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
          target.setAttribute("readonly", "readonly");
          setTimeout(() => {
            target.removeAttribute("readonly");
            target.focus();
          }, 100);
        }
      };

      document.addEventListener("focusin", preventZoom);
      return () => document.removeEventListener("focusin", preventZoom);
    }
  }, [isMobile]);

  const handleRefresh = async () => {
    if (onRefresh) {
      await onRefresh();
    } else {
      // Default refresh behavior
      return new Promise((resolve) => {
        setTimeout(() => {
          window.location.reload();
          resolve(void 0);
        }, 1000);
      });
    }
  };

    const content = (
    <div ref={containerRef} className="min-h-screen bg-background scrollable-content">
      {children}
    </div>
  );

  return (
    <div className="relative">
      {/* Mobile Enhancements */}
      {isMobile ? (
        <>
          {/* Add safe area classes for notch support */}
          <div className="pb-safe-bottom">
            {enablePullToRefresh ? (
              <PullToRefresh onRefresh={handleRefresh} className="min-h-screen">
                {content}
              </PullToRefresh>
            ) : (
              content
            )}
          </div>

          {/* Mobile Navigation */}
          <MobileNavigation
            cartItemCount={cartItemCount}
            onCartOpen={onCartOpen}
          />
        </>
      ) : (
        content
      )}

      {/* Add mobile-specific styles */}
      <style jsx global>{`
        @media (max-width: 768px) {
                    /* Smooth scrolling optimized for mobile */
          html {
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            overflow-y: auto;
          }

          /* Prevent horizontal scroll and ensure vertical scrolling */
          body {
            overflow-x: hidden;
            overflow-y: auto;
            touch-action: pan-y;
            -webkit-text-size-adjust: 100%;
          }

          /* Enhance touch targets */
          button,
          a,
          input,
          textarea,
          select {
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
          }

          /* Custom scrollbar for mobile */
          ::-webkit-scrollbar {
            width: 2px;
          }

          ::-webkit-scrollbar-track {
            background: transparent;
          }

          ::-webkit-scrollbar-thumb {
            background: rgba(0, 0, 0, 0.2);
            border-radius: 1px;
          }

          /* Safe area support */
          .safe-area-inset-top {
            padding-top: env(safe-area-inset-top);
          }

          .safe-area-inset-bottom {
            padding-bottom: env(safe-area-inset-bottom);
          }

          .safe-area-inset-left {
            padding-left: env(safe-area-inset-left);
          }

          .safe-area-inset-right {
            padding-right: env(safe-area-inset-right);
          }

          .pb-safe-bottom {
            padding-bottom: calc(5rem + env(safe-area-inset-bottom));
          }

          /* Optimize font rendering */
          * {
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          /* Improve button press feedback */
          button:active,
          .button:active {
            transform: scale(0.98);
            transition: transform 0.1s ease;
          }

          /* Enhance form inputs */
          input,
          textarea,
          select {
            font-size: 16px; /* Prevent zoom on iOS */
            border-radius: 8px;
          }

          /* Improve image loading */
          img {
            max-width: 100%;
            height: auto;
            image-rendering: optimizeQuality;
          }

          /* Hide focus outlines on touch */
          @media (pointer: coarse) {
            *:focus {
              outline: none;
            }
          }

          /* Optimize animations for mobile */
          @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
              animation-duration: 0.01ms !important;
              animation-iteration-count: 1 !important;
              transition-duration: 0.01ms !important;
            }
          }
        }

        /* Dark mode optimizations */
        @media (prefers-color-scheme: dark) and (max-width: 768px) {
          body {
            background-color: #000;
          }
        }

        /* High contrast mode */
        @media (prefers-contrast: high) {
          button,
          .button {
            border: 2px solid currentColor;
          }
        }

        /* Landscape orientation adjustments */
        @media (max-width: 768px) and (orientation: landscape) {
          .mobile-nav {
            padding: 0.5rem;
          }

          .safe-area-inset-left,
          .safe-area-inset-right {
            padding-left: env(safe-area-inset-left);
            padding-right: env(safe-area-inset-right);
          }
        }
      `}</style>
    </div>
  );
};

// Hook for mobile detection
export const useMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
};

// Hook for touch device detection
export const useTouch = () => {
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch("ontouchstart" in window || navigator.maxTouchPoints > 0);
  }, []);

  return isTouch;
};

// Mobile-optimized button component
export const MobileButton = motion.button;

// Mobile-optimized card component
export const MobileCard = ({
  children,
  className = "",
  onTap,
  enableGestures = true,
}: {
  children: React.ReactNode;
  className?: string;
  onTap?: () => void;
  enableGestures?: boolean;
}) => {
  const isMobile = useMobile();

  if (isMobile && enableGestures) {
    return (
      <TouchGestureHandler
        onTap={onTap}
        className={`block ${className}`}
        enableBounce={true}
        enableRipple={false}
      >
        <motion.div
          className="w-full h-full"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.1 }}
        >
          {children}
        </motion.div>
      </TouchGestureHandler>
    );
  }

  return (
    <div className={className} onClick={onTap}>
      {children}
    </div>
  );
};
