import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { ScrollIndicator } from "./ScrollIndicator";
import { FloatingProducts } from "./FloatingProducts";
import heroImage from "@/assets/hero-main.jpg";

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-background pt-16 lg:pt-20">
      {/* Background with parallax */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-hero" />
        <img
          src={heroImage}
          alt="Luxury Fashion"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating products */}
      <FloatingProducts />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <div
          className="mb-8 parallax-front"
          style={{
            transform: `translateY(${scrollY * -0.2}px)`,
          }}
        >
          <AnimatedHeadline
            text="ELEVATE YOUR STYLE"
            className="text-6xl md:text-8xl text-gradient-primary mb-4"
          />
          <AnimatedHeadline
            text="Luxury Redefined"
            className="text-3xl md:text-5xl text-foreground opacity-90"
          />
        </div>

        <p
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-2xl parallax-front"
          style={{
            transform: `translateY(${scrollY * -0.1}px)`,
            animationDelay: "2s",
            opacity: 0,
            animation: "fade-in 1s ease-out 2s forwards",
          }}
        >
          Discover our exclusive collection of premium fashion and accessories
        </p>

        <Button
          size="lg"
          className="hero-button animate-pulse-soft text-xl px-12 py-6 font-semibold tracking-wider uppercase parallax-front"
          style={{
            transform: `translateY(${scrollY * -0.15}px)`,
            animationDelay: "2.5s",
            opacity: 0,
            animation: "fade-in 1s ease-out 2.5s forwards",
          }}
        >
          Shop Now
        </Button>
      </div>

      {/* Scroll indicator */}
      <ScrollIndicator />
    </section>
  );
};
