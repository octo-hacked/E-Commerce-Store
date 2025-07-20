import { useEffect, useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

interface Sparkle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
}

export const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    let sparkleCounter = 0;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Create sparkle trail with consistent frequency
      setSparkles((prev) => {
        // Use performance.now() for higher precision + counter for uniqueness
        const uniqueId =
          Math.floor(performance.now() * 1000) + sparkleCounter++;
        const newSparkle: Sparkle = {
          id: uniqueId,
          x: e.clientX,
          y: e.clientY,
          opacity: 1,
          scale: Math.random() * 0.5 + 0.5,
        };
        return [...prev.slice(-19), newSparkle]; // Keep 19 + new one = 20 total
      });
    };

    const handleMouseLeave = () => {
      setSparkles([]);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []); // No dependencies needed since we use internal counter

  useEffect(() => {
    let fadeSparkles: NodeJS.Timeout;

    fadeSparkles = setInterval(() => {
      setSparkles((prev) =>
        prev
          .map((sparkle) => ({
            ...sparkle,
            opacity: sparkle.opacity - 0.1,
            scale: sparkle.scale * 0.95,
          }))
          .filter((sparkle) => sparkle.opacity > 0),
      );
    }, 50);

    return () => {
      if (fadeSparkles) {
        clearInterval(fadeSparkles);
      }
    };
  }, []);

  // Don't render custom cursor on mobile
  if (isMobile) {
    return null;
  }

  return (
    <>
      {/* Main cursor - always the same appearance */}
      <div
        className="cursor-sparkle w-6 h-6 rounded-full bg-gradient-to-r from-primary to-accent opacity-80"
        style={{
          left: mousePosition.x - 12,
          top: mousePosition.y - 12,
        }}
      />

      {/* Sparkle trail */}
      {sparkles.map((sparkle) => (
        <div
          key={sparkle.id}
          className="sparkle-trail w-2 h-2 rounded-full bg-primary"
          style={{
            left: sparkle.x - 4,
            top: sparkle.y - 4,
            opacity: sparkle.opacity,
            transform: `scale(${sparkle.scale})`,
            transition: "all 0.1s ease-out",
          }}
        />
      ))}
    </>
  );
};
