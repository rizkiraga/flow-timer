"use client";

import { motion } from "framer-motion";

interface HourglassAnimationProps {
  progress: number; // 0 to 1 (0 = full, 1 = empty)
}

export default function HourglassAnimation({ progress }: HourglassAnimationProps) {
  // Calculate sand heights based on progress
  // Top sand goes from full to empty
  // Bottom sand goes from empty to full
  
  // We'll use a simple SVG representation
  // The hourglass shape is static
  // The sand is dynamic
  
  return (
    <div className="relative w-64 h-96 flex items-center justify-center">
      <svg
        viewBox="0 0 100 150"
        className="w-full h-full drop-shadow-2xl"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Glass Container */}
        <path
          d="M10 10 H90 L55 75 L90 140 H10 L45 75 L10 10 Z"
          stroke="rgba(255, 255, 255, 0.6)"
          strokeWidth="4"
          className="stroke-white/50"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        
        {/* Top Sand */}
        <mask id="topMask">
           <path d="M10 10 H90 L55 75 L45 75 L10 10 Z" fill="white" />
        </mask>
        <motion.rect
            x="0"
            y="0"
            width="100"
            height="75"
            fill="var(--color-sand)"
            mask="url(#topMask)"
            initial={{ y: 0 }}
            animate={{ y: progress * 75 }}
            transition={{ type: "tween", ease: "linear", duration: 0.5 }}
        />

        {/* Bottom Sand */}
        <mask id="bottomMask">
           <path d="M10 140 H90 L55 75 L45 75 L10 140 Z" fill="white" />
        </mask>
        <motion.rect
            x="0"
            y="75"
            width="100"
            height="75"
            fill="var(--color-sand)"
            mask="url(#bottomMask)"
            initial={{ y: 75 }}
            animate={{ y: 75 - (progress * 75) }}
            transition={{ type: "tween", ease: "linear", duration: 0.5 }}
        />
        
        {/* Falling Sand Stream */}
        {progress > 0 && progress < 1 && (
            <motion.line
                x1="50"
                y1="75"
                x2="50"
                y2="140"
                stroke="var(--color-sand)"
                strokeWidth="2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            />
        )}
      </svg>
    </div>
  );
}
