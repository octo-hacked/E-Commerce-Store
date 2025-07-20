import { useState } from "react";
import { HeroSection } from "@/components/HeroSection";
import { CustomCursor } from "@/components/CustomCursor";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { useMobileScroll } from "@/hooks/useMobileScroll";

import { ProductCarousel } from "@/components/ProductCarousel";
import { ProductGrid } from "@/components/ProductGrid";
import { ProductPageSection } from "@/components/ProductPageSection";
import { BrandStorySection } from "@/components/BrandStorySection";
import { CartCheckoutSection } from "@/components/CartCheckoutSection";
import { SocialProofSection } from "@/components/SocialProofSection";
import { MobileResponsiveLayout } from "@/components/MobileResponsiveLayout";
import { UltraNavbar } from "@/components/UltraNavbar";

const Index = () => {
  const [cartItemCount, setCartItemCount] = useState(3); // Mock cart count
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Ensure proper mobile scrolling
  useMobileScroll();

  const handleRefresh = async () => {
    // Simulate refresh action
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log("Page refreshed!");
        resolve();
      }, 1500);
    });
  };

  const handleCartOpen = () => {
    setIsCartOpen(true);
  };

  return (
    <ErrorBoundary>
      <MobileResponsiveLayout
        enablePullToRefresh={true}
        onRefresh={handleRefresh}
        cartItemCount={cartItemCount}
        onCartOpen={handleCartOpen}
      >
                <div className="min-h-screen bg-background" data-scroll-section>
          <CustomCursor />
          <UltraNavbar
            cartItemCount={cartItemCount}
            onCartOpen={handleCartOpen}
          />
          <div data-scroll data-scroll-speed="-1">
            <HeroSection />
          </div>
          <div data-scroll data-scroll-speed="0.5">
            <ProductCarousel />
          </div>
          <div data-scroll data-scroll-speed="0.8">
            <ProductGrid />
          </div>
          <div data-scroll data-scroll-speed="0.6">
            <ProductPageSection />
          </div>
          <div data-scroll data-scroll-speed="0.4">
            <BrandStorySection />
          </div>
          <div data-scroll data-scroll-speed="0.7">
            <SocialProofSection />
          </div>
          <div data-scroll data-scroll-speed="0.5">
            <CartCheckoutSection />
          </div>
        </div>
      </MobileResponsiveLayout>
    </ErrorBoundary>
  );
};

export default Index;
