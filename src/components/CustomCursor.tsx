import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';

export const CustomCursor: React.FC = () => {
  const [isMobile, setIsMobile] = useState(true);
  const [cursorType, setCursorType] = useState<'default' | 'hover' | 'magnetic' | 'magnify' | 'drag'>('default');
  const [cursorText, setCursorText] = useState('');
  const [isVisible, setIsVisible] = useState(false);

  // Position motion states
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs to avoid jittery frame delays
  const springConfig = { damping: 30, stiffness: 350, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const checkViewport = () => {
      const match = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(match);
    };

    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => {
      window.removeEventListener('resize', checkViewport);
    };
  }, []);

  useEffect(() => {
    if (isMobile) {
      setIsVisible(false);
      return;
    }

    // Default to visible on desktop
    setIsVisible(true);

    // 2. Track mouse position values
    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseLeaveWindow = () => {
      setIsVisible(false);
    };

    const handleMouseEnterWindow = () => {
      setIsVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeaveWindow);
    document.addEventListener('mouseenter', handleMouseEnterWindow);

    // 3. Coordinate hover elements watcher using delegating class triggers
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Closest queries
      const isButton = target.closest('button') || target.closest('a') || target.closest('[role="button"]');
      const isCard = target.closest('[id^="col-card-"]') || target.closest('[id^="prod-card-"]') || target.closest('[id^="wish-card-"]');
      const isZoomLens = target.closest('#zoom-lens-window');
      const isInteractive = target.closest('.cursor-interactive');

      if (isZoomLens) {
        setCursorType('magnify');
        setCursorText('MAGNIFY');
      } else if (isCard) {
        setCursorType('hover');
        setCursorText('VIEW');
      } else if (isButton || isInteractive) {
        setCursorType('magnetic');
        setCursorText('');
      } else {
        setCursorType('default');
        setCursorText('');
      }
    };

    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
      document.removeEventListener('mouseenter', handleMouseEnterWindow);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [isMobile, cursorX, cursorY]);

  if (isMobile || !isVisible) {
    return null;
  }

  // Ring styling setups dynamically mapping classes based on states
  const getCursorStyles = () => {
    switch (cursorType) {
      case 'hover':
        return {
          width: 80,
          height: 80,
          backgroundColor: 'rgba(201, 169, 110, 0.15)',
          borderColor: '#C9A96E',
          borderWidth: '1.5px',
        };
      case 'magnetic':
        return {
          width: 50,
          height: 50,
          backgroundColor: 'rgba(255, 255, 255, 0.12)',
          borderColor: '#FFFFFF',
          borderWidth: '2px',
          mixBlendMode: 'difference' as const,
        };
      case 'magnify':
        return {
          width: 90,
          height: 90,
          backgroundColor: 'rgba(0, 0, 0, 0.85)',
          borderColor: '#C9A96E',
          borderWidth: '1px',
        };
      case 'drag':
        return {
          width: 65,
          height: 65,
          backgroundColor: 'rgba(201, 169, 110, 0.2)',
          borderColor: '#C9A96E',
          borderWidth: '1.5px',
        };
      default:
        return {
          width: 24,
          height: 24,
          backgroundColor: 'transparent',
          borderColor: '#C9A96E',
          borderWidth: '1.5px',
        };
    }
  };

  return (
    <>
      {/* 1. Main outer responsive circle */}
      <motion.div
        id="lux-custom-cursor"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center border transition-all duration-300 ease-out-expo"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: '-50%',
          translateY: '-50%',
          ...getCursorStyles(),
        }}
      >
        {/* Cursor textual label for special triggers */}
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[9px] font-mono tracking-widest font-bold text-[#C9A96E]"
            style={{ color: cursorType === 'magnify' ? '#C9A96E' : '#FFFFFF' }}
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* 2. Custom inner core point */}
      <motion.div
        id="lux-custom-cursor-dot"
        className="fixed top-0 left-0 w-2 h-2 bg-[#C9A96E] rounded-full pointer-events-none z-[10000] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          transformOrigin: 'center',
        }}
      />
    </>
  );
};
