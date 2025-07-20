import { useRef, useState, useCallback } from "react";
import {
  motion,
  PanInfo,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

interface TouchGestureHandlerProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  onTap?: () => void;
  onDoubleTap?: () => void;
  swipeThreshold?: number;
  className?: string;
  enableBounce?: boolean;
  enableRipple?: boolean;
}

export const TouchGestureHandler = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  onTap,
  onDoubleTap,
  swipeThreshold = 50,
  className = "",
  enableBounce = true,
  enableRipple = true,
}: TouchGestureHandlerProps) => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const [ripples, setRipples] = useState<
    Array<{ id: number; x: number; y: number }>
  >([]);
  const [tapCount, setTapCount] = useState(0);
  const [tapTimer, setTapTimer] = useState<NodeJS.Timeout | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const opacity = useTransform(
    x,
    [
      -swipeThreshold * 2,
      -swipeThreshold,
      0,
      swipeThreshold,
      swipeThreshold * 2,
    ],
    [0.5, 0.8, 1, 0.8, 0.5],
  );

  const handleDragEnd = useCallback(
    (event: any, info: PanInfo) => {
      const { offset, velocity } = info;

      // Determine swipe direction based on offset and velocity
      if (Math.abs(offset.x) > Math.abs(offset.y)) {
        // Horizontal swipe
        if (offset.x > swipeThreshold || velocity.x > 500) {
          onSwipeRight?.();
          if (enableBounce) {
            animate(x, 100, { duration: 0.2 }).then(() => {
              animate(x, 0, { duration: 0.3, type: "spring" });
            });
          }
        } else if (offset.x < -swipeThreshold || velocity.x < -500) {
          onSwipeLeft?.();
          if (enableBounce) {
            animate(x, -100, { duration: 0.2 }).then(() => {
              animate(x, 0, { duration: 0.3, type: "spring" });
            });
          }
        } else {
          // Snap back
          animate(x, 0, { duration: 0.3, type: "spring" });
        }
      } else {
        // Vertical swipe
        if (offset.y > swipeThreshold || velocity.y > 500) {
          onSwipeDown?.();
          if (enableBounce) {
            animate(y, 50, { duration: 0.2 }).then(() => {
              animate(y, 0, { duration: 0.3, type: "spring" });
            });
          }
        } else if (offset.y < -swipeThreshold || velocity.y < -500) {
          onSwipeUp?.();
          if (enableBounce) {
            animate(y, -50, { duration: 0.2 }).then(() => {
              animate(y, 0, { duration: 0.3, type: "spring" });
            });
          }
        } else {
          // Snap back
          animate(y, 0, { duration: 0.3, type: "spring" });
        }
      }
    },
    [
      onSwipeLeft,
      onSwipeRight,
      onSwipeUp,
      onSwipeDown,
      swipeThreshold,
      enableBounce,
      x,
      y,
    ],
  );

  const handleTap = useCallback(
    (event: React.MouseEvent) => {
      if (enableRipple) {
        const rect = constraintsRef.current?.getBoundingClientRect();
        if (rect) {
          const rippleX = event.clientX - rect.left;
          const rippleY = event.clientY - rect.top;
          const newRipple = { id: Date.now(), x: rippleX, y: rippleY };

          setRipples((prev) => [...prev, newRipple]);

          setTimeout(() => {
            setRipples((prev) =>
              prev.filter((ripple) => ripple.id !== newRipple.id),
            );
          }, 600);
        }
      }

      // Handle double tap
      if (onDoubleTap) {
        setTapCount((prev) => prev + 1);

        if (tapTimer) {
          clearTimeout(tapTimer);
          setTapTimer(null);
        }

        const timer = setTimeout(() => {
          if (tapCount === 0) {
            // Single tap
            onTap?.();
          } else if (tapCount === 1) {
            // Double tap
            onDoubleTap();
          }
          setTapCount(0);
        }, 300);

        setTapTimer(timer);
      } else {
        // Single tap only
        onTap?.();
      }
    },
    [onTap, onDoubleTap, enableRipple, tapCount, tapTimer],
  );

    // Only enable drag if there are swipe handlers
  const hasSwipeHandlers = onSwipeLeft || onSwipeRight || onSwipeUp || onSwipeDown;

    return (
    <motion.div
      ref={constraintsRef}
      className={`relative overflow-hidden ${className}`}
      style={{ x, y, opacity }}
      drag={hasSwipeHandlers}
      dragConstraints={hasSwipeHandlers ? { left: 0, right: 0, top: 0, bottom: 0 } : undefined}
      dragElastic={hasSwipeHandlers ? 0.2 : undefined}
      dragDirectionLock={true}
      dragMomentum={false}
      onDragEnd={hasSwipeHandlers ? handleDragEnd : undefined}
      onClick={handleTap}
      whileTap={{ scale: enableBounce ? 0.98 : 1 }}
      transition={{ duration: 0.1 }}
    >
      {children}

      {/* Ripple Effects */}
      {enableRipple &&
        ripples.map((ripple) => (
          <motion.div
            key={ripple.id}
            className="absolute bg-primary/20 rounded-full pointer-events-none"
            style={{
              left: ripple.x - 25,
              top: ripple.y - 25,
              width: 50,
              height: 50,
            }}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 6, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
    </motion.div>
  );
};

// Swipeable Card Component
interface SwipeableCardProps {
  children: React.ReactNode;
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  className?: string;
  leftAction?: {
    icon: React.ReactNode;
    color: string;
    label: string;
  };
  rightAction?: {
    icon: React.ReactNode;
    color: string;
    label: string;
  };
}

export const SwipeableCard = ({
  children,
  onSwipeLeft,
  onSwipeRight,
  className = "",
  leftAction,
  rightAction,
}: SwipeableCardProps) => {
  const x = useMotionValue(0);
  const opacity = useTransform(x, [-150, 0, 150], [0, 1, 0]);
  const leftActionOpacity = useTransform(x, [-150, -75, 0], [1, 0.5, 0]);
  const rightActionOpacity = useTransform(x, [0, 75, 150], [0, 0.5, 1]);

  const handleDragEnd = (event: any, info: PanInfo) => {
    if (info.offset.x > 100) {
      onSwipeRight?.();
      animate(x, 300, { duration: 0.3 });
    } else if (info.offset.x < -100) {
      onSwipeLeft?.();
      animate(x, -300, { duration: 0.3 });
    } else {
      animate(x, 0, { duration: 0.3, type: "spring" });
    }
  };

  return (
    <div className="relative">
      {/* Background Actions */}
      {leftAction && (
        <motion.div
          className="absolute inset-y-0 left-0 flex items-center justify-start pl-6 w-full"
          style={{
            backgroundColor: leftAction.color,
            opacity: leftActionOpacity,
          }}
        >
          <div className="flex items-center gap-2 text-white">
            {leftAction.icon}
            <span className="font-semibold">{leftAction.label}</span>
          </div>
        </motion.div>
      )}

      {rightAction && (
        <motion.div
          className="absolute inset-y-0 right-0 flex items-center justify-end pr-6 w-full"
          style={{
            backgroundColor: rightAction.color,
            opacity: rightActionOpacity,
          }}
        >
          <div className="flex items-center gap-2 text-white">
            <span className="font-semibold">{rightAction.label}</span>
            {rightAction.icon}
          </div>
        </motion.div>
      )}

      {/* Card Content */}
      <motion.div
        className={`relative bg-background ${className}`}
        style={{ x, opacity }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.02 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

// Pull to Refresh Component
interface PullToRefreshProps {
  children: React.ReactNode;
  onRefresh: () => Promise<void>;
  className?: string;
}

export const PullToRefresh = ({
  children,
  onRefresh,
  className = "",
}: PullToRefreshProps) => {
  const [isRefreshing, setIsRefreshing] = useState(false);
  const y = useMotionValue(0);
  const opacity = useTransform(y, [0, 50, 100], [0, 0.5, 1]);
  const scale = useTransform(y, [0, 100], [0.8, 1]);

    const handleDragEnd = async (event: any, info: PanInfo) => {
    // Only trigger refresh if dragging down from the very top
    const isAtTop = window.scrollY === 0;

    if (info.offset.y > 100 && !isRefreshing && isAtTop) {
      setIsRefreshing(true);
      animate(y, 60, { duration: 0.2 });

      try {
        await onRefresh();
      } finally {
        setIsRefreshing(false);
        animate(y, 0, { duration: 0.4, type: "spring" });
      }
    } else {
      animate(y, 0, { duration: 0.3, type: "spring" });
    }
  };

  return (
    <div className={`relative ${className}`}>
      {/* Pull to Refresh Indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 flex items-center justify-center py-4 text-primary"
        style={{ y: y.get() - 60, opacity, scale }}
      >
        {isRefreshing ? (
          <motion.div
            className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        ) : (
          <motion.div
            className="text-sm font-semibold"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            Pull to refresh
          </motion.div>
        )}
      </motion.div>

            {/* Content */}
      <motion.div
        style={{ y }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={0.3}
        dragDirectionLock={true}
        dragMomentum={false}
        onDragEnd={handleDragEnd}
        onDragStart={(event, info) => {
          // Only allow drag if at the top of the page
          if (window.scrollY > 0) {
            event.preventDefault();
            return false;
          }
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};
