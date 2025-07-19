import { Mouse } from 'lucide-react';

export const ScrollIndicator = () => {
  return (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center text-muted-foreground">
      <div className="animate-bounce-mouse mb-2">
        <Mouse size={24} className="text-primary" />
      </div>
      <span className="text-sm font-medium tracking-wider uppercase">Scroll</span>
    </div>
  );
};