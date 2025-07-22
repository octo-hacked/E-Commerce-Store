import { useEffect } from 'react';

export const useSmoothScroll = () => {
  useEffect(() => {
        // Enhanced smooth scrolling with momentum
    const smoothScroll = (target: Element, duration: number = 400) => {
      const targetPosition = target.getBoundingClientRect().top + window.pageYOffset;
      const startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      let startTime: number | null = null;

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
        window.scrollTo(0, run);
        if (timeElapsed < duration) requestAnimationFrame(animation);
      };

      const easeInOutCubic = (t: number, b: number, c: number, d: number) => {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
      };

      requestAnimationFrame(animation);
    };

    // Override default link behavior for smooth scrolling
    const handleLinkClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetId = target.getAttribute('href')?.substring(1);
        if (targetId) {
          const targetElement = document.getElementById(targetId);
          if (targetElement) {
            smoothScroll(targetElement);
          }
        }
      }
    };

    // Add smooth scroll to all internal links
    document.addEventListener('click', handleLinkClick);

    // Enhanced wheel scrolling
    let isScrolling = false;
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return;
      
      isScrolling = true;
            const delta = e.deltaY;
      const currentScroll = window.pageYOffset;
      const targetScroll = currentScroll + (delta * 3.5);
      
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
      
            setTimeout(() => {
        isScrolling = false;
      }, 50);
    };

    // Add enhanced wheel scrolling for desktop
    if (window.innerWidth > 768) {
      document.addEventListener('wheel', handleWheel, { passive: true });
    }

    return () => {
      document.removeEventListener('click', handleLinkClick);
      if (window.innerWidth > 768) {
        document.removeEventListener('wheel', handleWheel);
      }
    };
  }, []);
};
