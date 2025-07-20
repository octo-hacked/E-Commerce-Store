import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AnimatedHeadline } from "./AnimatedHeadline";
import { ScrollIndicator } from "./ScrollIndicator";
import { FloatingProducts } from "./FloatingProducts";
import { Star, Sparkles, Crown, Award } from "lucide-react";
import heroImage from "@/assets/hero-main.jpg";

export const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      className="relative h-screen md:h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"
      style={{ height: "calc(100vh - env(safe-area-inset-bottom))" }}
    >
      {/* Background with enhanced parallax */}
      <div
        className="absolute inset-0 parallax-bg"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          willChange: "transform",
        }}
      >
        <img
          src={heroImage}
          alt="Luxury Fashion"
          className="w-full h-full object-cover opacity-50"
          loading="eager"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/50 via-transparent to-slate-800/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
      </div>

      {/* Floating products */}
      <FloatingProducts />

      {/* Premium decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-10 animate-pulse">
          <Crown className="text-amber-400 w-8 h-8 opacity-30" />
        </div>
        <div className="absolute top-1/3 right-16 animate-pulse delay-1000">
          <Sparkles className="text-amber-300 w-6 h-6 opacity-40" />
        </div>
        <div className="absolute bottom-1/3 left-20 animate-pulse delay-2000">
          <Award className="text-amber-500 w-7 h-7 opacity-25" />
        </div>
      </div>

      {/* Main content - perfectly centered */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 md:-mt-10 pb-24 md:pb-0 pt-4 md:pt-0">
        <div className="max-w-6xl mx-auto">
          {/* Premium badge */}
          <div
            className="mb-8 parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.25}px)`,
              willChange: "transform",
            }}
          >
            <Badge
              variant="outline"
              className="bg-black/20 backdrop-blur-sm border-amber-400/50 text-amber-400 px-6 py-2 text-sm font-medium uppercase tracking-wider"
            >
              <Star className="w-3 h-3 mr-2" />
              Luxury Collection 2024
            </Badge>
          </div>

          {/* Main headlines */}
          <div
            className="mb-8 parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.2}px)`,
              willChange: "transform",
            }}
          >
            <AnimatedHeadline
              text="ELEVATE YOUR STYLE"
              className="text-3xl md:text-7xl lg:text-8xl xl:text-9xl text-gradient-primary mb-4 md:mb-6 font-bold tracking-tight"
            />
            <div className="md:hidden">
              <AnimatedHeadline
                text="Luxury"
                className="text-xl text-white/90 font-light tracking-wide"
              />
              <AnimatedHeadline
                text="Redefined"
                className="text-xl text-white/90 font-light tracking-wide"
              />
            </div>
            <div className="hidden md:block">
              <AnimatedHeadline
                text="Luxury Redefined"
                className="text-2xl md:text-4xl lg:text-5xl text-white/90 font-light tracking-wide"
              />
            </div>
          </div>

          {/* Premium description */}
          <div
            className="mb-6 md:mb-12 parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.1}px)`,
            }}
          >
            <p className="text-sm md:text-lg lg:text-xl text-white/80 mb-4 md:mb-6 max-w-3xl mx-auto font-light leading-relaxed">
              Discover our exclusive collection of premium fashion and
              accessories crafted for the discerning individual
            </p>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 text-xs md:text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" />
                <span>Curated Excellence</span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" />
                <span>Premium Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Exclusive Designs</span>
              </div>
            </div>
          </div>

          {/* CTA buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center items-center parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.15}px)`,
            }}
          >
            <Button
              size="lg"
              className="hero-button bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-black text-sm md:text-lg px-8 md:px-12 py-4 md:py-6 font-semibold tracking-wider uppercase border-0 shadow-2xl hover:shadow-amber-500/25 transition-all duration-300"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Shop Collection
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20 hover:border-white/50 text-sm md:text-lg px-8 md:px-12 py-4 md:py-6 font-medium tracking-wider uppercase transition-all duration-300"
            >
              View Catalog
            </Button>
          </div>

          {/* Premium stats */}
          <div
            className="mt-8 md:mt-16 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.05}px)`,
            }}
          >
            <div className="text-center">
              <div className="text-lg md:text-2xl lg:text-3xl font-bold text-white mb-1">
                50K+
              </div>
              <div className="text-xs md:text-sm text-white/60 uppercase tracking-wider">
                Happy Clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-2xl lg:text-3xl font-bold text-white mb-1">
                500+
              </div>
              <div className="text-xs md:text-sm text-white/60 uppercase tracking-wider">
                Premium Items
              </div>
            </div>
            <div className="text-center">
              <div className="text-lg md:text-2xl lg:text-3xl font-bold text-white mb-1">
                15+
              </div>
              <div className="text-xs md:text-sm text-white/60 uppercase tracking-wider">
                Years Legacy
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - positioned at absolute bottom */}
      <div className="absolute bottom-16 md:bottom-4 left-1/2 transform -translate-x-1/2 z-20">
        <ScrollIndicator />
      </div>
    </section>
  );
};
