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
          className="w-full h-full object-cover opacity-60 md:opacity-50"
          loading="eager"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/40 md:from-slate-900/50 via-transparent to-slate-800/40 md:to-slate-800/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 md:from-slate-900/30 via-transparent to-transparent" />
      </div>

      {/* Floating products */}
      <FloatingProducts />

      {/* Premium decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-4 md:left-10 animate-pulse">
          <Crown className="text-amber-400 w-6 md:w-8 h-6 md:h-8 opacity-40 md:opacity-30" />
        </div>
        <div className="absolute top-1/3 right-4 md:right-16 animate-pulse delay-1000">
          <Sparkles className="text-amber-300 w-5 md:w-6 h-5 md:h-6 opacity-50 md:opacity-40" />
        </div>
        <div className="absolute bottom-1/3 left-4 md:left-20 animate-pulse delay-2000">
          <Award className="text-amber-500 w-6 md:w-7 h-6 md:h-7 opacity-35 md:opacity-25" />
        </div>
        {/* Additional mobile decorative elements */}
        <div className="absolute top-1/2 right-8 animate-pulse delay-500 md:hidden">
          <Star className="text-amber-400 w-4 h-4 opacity-30" />
        </div>
        <div className="absolute bottom-1/4 right-6 animate-pulse delay-1500 md:hidden">
          <Sparkles className="text-amber-300 w-3 h-3 opacity-40" />
        </div>
      </div>

      {/* Main content - perfectly centered */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 py-16 md:py-0">
        <div className="max-w-6xl mx-auto space-y-6 md:space-y-8">
          {/* Premium badge */}
          <div
            className="parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.25}px)`,
              willChange: "transform",
            }}
          >
            <Badge
              variant="outline"
              className="bg-black/20 backdrop-blur-sm border-amber-400/50 text-amber-400 px-6 py-2 text-sm font-medium uppercase tracking-wider"
            >
              <Crown className="w-3 h-3 mr-2" />
              Luxury Collection 2024
            </Badge>
          </div>

          {/* Main headlines */}
          <div
            className="parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.2}px)`,
              willChange: "transform",
            }}
          >
            <AnimatedHeadline
              text="ELEVATE YOUR STYLE"
              className="text-4xl md:text-7xl lg:text-8xl xl:text-9xl text-gradient-primary mb-1 md:mb-2 font-bold tracking-tight"
            />
            <div className="md:hidden">
              <AnimatedHeadline
                text="Luxury"
                className="text-2xl text-white/90 font-light tracking-wide"
              />
              <AnimatedHeadline
                text="Redefined"
                className="text-2xl text-white/90 font-light tracking-wide"
              />
            </div>
            <div className="hidden md:block">
              <AnimatedHeadline
                text="Luxury Redefined"
                className="text-4xl md:text-5xl lg:text-6xl text-white/90 font-light tracking-wide"
              />
            </div>
          </div>

          {/* Premium description */}
          <div
            className="parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.1}px)`,
            }}
          >
            <p className="text-base md:text-lg lg:text-xl text-white/80 mb-4 md:mb-6 max-w-3xl mx-auto font-light leading-relaxed hidden md:block">
              Discover our exclusive collection of premium fashion and
              accessories crafted for the discerning individual
            </p>

            {/* Mobile simplified description */}
            <p className="text-sm text-white/80 mb-4 max-w-2xl mx-auto font-light leading-relaxed md:hidden">
              Premium fashion for the discerning individual
            </p>

            {/* Trust indicators - reduced on mobile */}
            <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 text-xs md:text-sm text-white/60">
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Curated Excellence</span>
                <span className="sm:hidden">Premium</span>
              </div>
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Premium Quality</span>
                <span className="sm:hidden">Quality</span>
              </div>
              <div className="flex items-center gap-2 hidden md:flex">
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

          {/* Premium stats - simplified on mobile */}
          <div
            className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 max-w-2xl mx-auto parallax-front"
            style={{
              transform: `translateY(${scrollY * -0.05}px)`,
            }}
          >
            <div className="text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">
                50K+
              </div>
              <div className="text-xs md:text-sm text-white/60 uppercase tracking-wider">
                Clients
              </div>
            </div>
            <div className="text-center">
              <div className="text-xl md:text-2xl lg:text-3xl font-bold text-white mb-1">
                500+
              </div>
              <div className="text-xs md:text-sm text-white/60 uppercase tracking-wider">
                Items
              </div>
            </div>
            <div className="text-center hidden md:block">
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
