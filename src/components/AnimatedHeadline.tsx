import { useEffect, useState } from 'react';

interface AnimatedHeadlineProps {
  text: string;
  className?: string;
}

export const AnimatedHeadline = ({ text, className = '' }: AnimatedHeadlineProps) => {
  const [visibleLetters, setVisibleLetters] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnimating(true);
      const interval = setInterval(() => {
        setVisibleLetters(prev => {
          if (prev >= text.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 100);
      
      return () => clearInterval(interval);
    }, 500);

    return () => clearTimeout(timer);
  }, [text.length]);

  return (
    <h1 className={`font-display font-bold leading-tight ${className}`}>
      {text.split('').map((letter, index) => (
        <span
          key={index}
          className={`inline-block ${
            index < visibleLetters 
              ? 'animate-letter-appear' 
              : 'opacity-0'
          }`}
          style={{
            animationDelay: `${index * 0.05}s`,
          }}
        >
          {letter === ' ' ? '\u00A0' : letter}
        </span>
      ))}
    </h1>
  );
};