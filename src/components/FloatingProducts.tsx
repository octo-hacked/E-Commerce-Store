import { useEffect, useState } from "react";
import floatingProductsImage from "@/assets/floating-products.png";

interface FloatingProduct {
  id: number;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  scale: number;
  rotation: number;
}

export const FloatingProducts = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [products] = useState<FloatingProduct[]>(() => [
    { id: 1, x: 20, y: 30, baseX: 20, baseY: 30, scale: 0.8, rotation: 0 },
    { id: 2, x: 80, y: 20, baseX: 80, baseY: 20, scale: 0.6, rotation: 0 },
    { id: 3, x: 15, y: 70, baseX: 15, baseY: 70, scale: 0.7, rotation: 0 },
    { id: 4, x: 85, y: 75, baseX: 85, baseY: 75, scale: 0.5, rotation: 0 },
  ]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (window.innerWidth && window.innerHeight) {
        const x = (e.clientX / window.innerWidth) * 100;
        const y = (e.clientY / window.innerHeight) * 100;
        setMousePosition({ x, y });
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {products.map((product) => {
        const offsetX = (mousePosition.x - 50) * 0.02;
        const offsetY = (mousePosition.y - 50) * 0.02;

        return (
          <div
            key={product.id}
            className="absolute w-32 h-32 animate-float opacity-20"
            style={{
              left: `${product.baseX + offsetX}%`,
              top: `${product.baseY + offsetY}%`,
              transform: `scale(${product.scale}) rotate(${product.rotation}deg)`,
              transition: "all 0.3s ease-out",
              animationDelay: `${product.id * 0.5}s`,
            }}
          >
            <img
              src={floatingProductsImage}
              alt=""
              className="w-full h-full object-contain filter brightness-200"
            />
          </div>
        );
      })}
    </div>
  );
};
