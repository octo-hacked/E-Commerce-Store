import { useEffect, useRef, useCallback } from "react";

interface UseOptimizedScrollOptions {
  onScroll?: (scrollY: number, direction: "up" | "down") => void;
  threshold?: number;
  throttleMs?: number;
}

export const useOptimizedScroll = ({
  onScroll,
  threshold = 10,
  throttleMs = 16, // ~60fps
}: UseOptimizedScrollOptions = {}) => {
  const lastScrollY = useRef(0);
  const lastCallTime = useRef(0);
  const rafId = useRef<number>();

  const handleScroll = useCallback(() => {
    const now = performance.now();

    // Throttle to avoid excessive calls
    if (now - lastCallTime.current < throttleMs) {
      return;
    }

    const currentScrollY = window.scrollY;
    const scrollDifference = currentScrollY - lastScrollY.current;

    // Always trigger for immediate response, but with smarter detection
    if (
      Math.abs(scrollDifference) >= threshold ||
      Math.abs(scrollDifference) > 1
    ) {
      const direction = scrollDifference > 0 ? "down" : "up";
      onScroll?.(currentScrollY, direction);
      lastScrollY.current = currentScrollY;
      lastCallTime.current = now;
    }
  }, [onScroll, threshold, throttleMs]);

  const onScrollRAF = useCallback(() => {
    if (rafId.current) {
      cancelAnimationFrame(rafId.current);
    }

    rafId.current = requestAnimationFrame(handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    // Use passive listeners for better performance
    window.addEventListener("scroll", onScrollRAF, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScrollRAF);
      if (rafId.current) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [onScrollRAF]);

  return { lastScrollY: lastScrollY.current };
};
