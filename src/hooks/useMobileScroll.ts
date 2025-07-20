import { useEffect } from "react";

export const useMobileScroll = () => {
  useEffect(() => {
    // Mobile-specific scroll fixes
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      // Ensure body can scroll
      document.body.style.overflow = 'auto';
      document.body.style.overflowX = 'hidden';
      document.body.style.touchAction = 'pan-y';
      document.body.style.webkitOverflowScrolling = 'touch';
      
      // Fix iOS momentum scrolling
      document.documentElement.style.webkitOverflowScrolling = 'touch';
      document.documentElement.style.overflow = 'auto';
      
      // Prevent zoom on double tap while allowing scroll
      let lastTouchEnd = 0;
      const preventZoom = (e: TouchEvent) => {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
          e.preventDefault();
        }
        lastTouchEnd = now;
      };
      
      document.addEventListener('touchend', preventZoom, { passive: false });
      
      // Clean up
      return () => {
        document.removeEventListener('touchend', preventZoom);
      };
    }
  }, []);
};
