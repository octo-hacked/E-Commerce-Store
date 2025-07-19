import { HeroSection } from '@/components/HeroSection';
import { CustomCursor } from '@/components/CustomCursor';
import { ProductCarousel } from '@/components/ProductCarousel';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <CustomCursor />
      <HeroSection />
      <ProductCarousel />
      
      {/* Placeholder for additional sections */}
      <div className="h-screen bg-secondary flex items-center justify-center">
        <p className="text-2xl text-muted-foreground">Next sections will go here...</p>
      </div>
    </div>
  );
};

export default Index;
