import { useEffect, useState } from "react";

interface AnimatedHeadlineProps {
  text: string;
  className?: string;
}

export const AnimatedHeadline = ({
  text,
  className = "",
}: AnimatedHeadlineProps) => {
  const [visibleLetters, setVisibleLetters] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    let interval: NodeJS.Timeout;

    timer = setTimeout(() => {
      setIsAnimating(true);
      interval = setInterval(() => {
        setVisibleLetters((prev) => {
          if (prev >= text.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 100);
    }, 500);

    return () => {
      clearTimeout(timer);
      if (interval) clearInterval(interval);
    };
  }, [text.length]);

  return (
    <h1 className={`font-display font-bold leading-tight ${className}`}>
      {text.split("").map((letter, index) => (
        <span
          key={index}
          className={`inline-block ${
            index < visibleLetters ? "animate-letter-appear" : "opacity-0"
          }`}
          style={{
            animationDelay: `${index * 0.05}s`,
          }}
        >
          {letter === " " ? "\u00A0" : letter}
        </span>
      ))}
    </h1>
  );
};
