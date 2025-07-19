import { useEffect, useState, useRef, useCallback } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
  timestamp: number;
}

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const [isHovering, setIsHovering] = useState(false);
  const sparkleIdRef = useRef(0);
  const lastSparkleTime = useRef(0);
  const isMobile = useIsMobile();

  // Don't render on mobile
  if (isMobile) {
    return null;
  }

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });

    // Throttle sparkle creation to prevent performance issues
    const now = Date.now();
    if (now - lastSparkleTime.current < 30) return; // Limit to ~33fps
    lastSparkleTime.current = now;

    // Check if hovering over interactive elements
    const target = e.target as HTMLElement;
    const isInteractive =
      target.closest('button, a, [role="button"], input, select, textarea') ||
      target.style.cursor === "pointer" ||
      window.getComputedStyle(target).cursor === "pointer";

    setIsHovering(!!isInteractive);

    // Create sparkle trail with reduced frequency
    const newSparkle: Sparkle = {
      id: sparkleIdRef.current++,
      x: e.clientX,
      y: e.clientY,
      opacity: 0.8,
      scale: Math.random() * 0.3 + 0.4,
      timestamp: now,
    };

    setSparkles((prev) => [...prev.slice(-15), newSparkle]); // Reduced trail length
  }, []);

  const handleMouseLeave = useCallback(() => {
    setSparkles([]);
    setIsHovering(false);
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [handleMouseMove, handleMouseLeave]);

  useEffect(() => {
    const fadeSparkles = setInterval(() => {
      const now = Date.now();
      setSparkles((prev) =>
        prev
          .map((sparkle) => ({
            ...sparkle,
            opacity: Math.max(0, sparkle.opacity - 0.12),
            scale: sparkle.scale * 0.94,
          }))
          .filter(
            (sparkle) =>
              sparkle.opacity > 0.05 && now - sparkle.timestamp < 1500, // Auto cleanup after 1.5s
          ),
      );
    }, 60); // Slightly slower fade for better performance

    return () => clearInterval(fadeSparkles);
  }, []);

  return (
    <>
      {/* Main cursor */}
      <div
        className={`cursor-sparkle w-5 h-5 rounded-full transition-all duration-200 ${
          isHovering
            ? "bg-gradient-to-r from-primary to-accent opacity-90 scale-125"
            : "bg-gradient-to-r from-primary/70 to-accent/70 opacity-70"
        }`}
        style={{
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
        }}
      />

      {/* Hover indicator for interactive elements */}
      {isHovering && (
        <div
          className="cursor-hover-ring w-8 h-8 rounded-full border-2 border-primary/40"
          style={{
            left: mousePosition.x - 16,
            top: mousePosition.y - 16,
          }}
        />
      )}

      {/* Sparkle trail */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle-trail w-1.5 h-1.5 rounded-full bg-primary/80"
          style={{
            left: sparkle.x - 3,
            top: sparkle.y - 3,
            opacity: sparkle.opacity,
            transform: `scale(${sparkle.scale})`,
          }}
        />
      ))}
    </>
  );
};
