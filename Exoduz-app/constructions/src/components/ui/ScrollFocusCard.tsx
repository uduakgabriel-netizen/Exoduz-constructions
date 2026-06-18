"use client";

import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

interface ScrollFocusCardProps {
  children: React.ReactNode;
}

/**
 * A wrapper component that automatically triggers the "hover" animation variant
 * when the card is centered in the viewport on mobile devices.
 */
export default function ScrollFocusCard({ children }: ScrollFocusCardProps) {
  const ref = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Detect when the element is in the center 20% of the screen
  const isInCenter = useInView(ref, { 
    margin: "-40% 0% -40% 0%" 
  });

  return (
    <div ref={ref} className="h-full">
      {React.Children.map(children, child => {
        if (React.isValidElement(child)) {
          return React.cloneElement(child as any, {
            // Trigger the "hover" state programmatically on mobile when centered
            animate: (isMobile && isInCenter) ? "hover" : "idle"
          });
        }
        return child;
      })}
    </div>
  );
}
