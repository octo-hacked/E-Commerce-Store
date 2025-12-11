import { useEffect } from "react";

export const useMobileScroll = () => {
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      document.body.style.overscrollBehavior = 'none';
    }
    
    return () => {
      document.body.style.overscrollBehavior = '';
    };
  }, []);
};
