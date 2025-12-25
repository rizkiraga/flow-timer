"use client";

import { motion } from "framer-motion";

interface CoffeeDripAnimationProps {
    progress: number; // 0 to 1 (0 = empty, 1 = full)
    isDripping?: boolean;
}

export default function CoffeeDripAnimation({ progress, isDripping = true }: CoffeeDripAnimationProps) {
    return (
        <div className="relative w-64 h-64 flex items-center justify-center">
            <svg
                viewBox="0 0 200 200"
                className="w-full h-full drop-shadow-xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Steam Animation */}
                {progress > 0 && (
                    <g className="opacity-60">
                        {[0, 1, 2].map((i) => (
                            <motion.path
                                key={i}
                                d={`M${85 + i * 15} 60 Q${90 + i * 15} 50, ${85 + i * 15} 40 T${85 + i * 15} 20`}
                                stroke="var(--color-cream)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0, y: 10 }}
                                animate={{
                                    pathLength: [0, 1, 1],
                                    opacity: [0, 0.5, 0],
                                    y: [-10, -30]
                                }}
                                transition={{
                                    duration: 2.5,
                                    repeat: Infinity,
                                    delay: i * 0.8,
                                    ease: "easeInOut"
                                }}
                            />
                        ))}
                    </g>
                )}

                {/* Dripper / Filter (Abstract representation at top) */}
                <path
                    d="M70 10 L130 10 L115 50 H85 Z"
                    fill="var(--color-warm-brown)"
                    className="drop-shadow-sm"
                />

                {/* Falling Drop */}
                {isDripping && progress < 1 && (
                    <motion.circle
                        cx="100"
                        cy="50"
                        r="4"
                        fill="var(--color-warm-brown)"
                        initial={{ y: 0, opacity: 1 }}
                        animate={{ y: 80, opacity: 0 }}
                        transition={{
                            duration: 0.8,
                            repeat: Infinity,
                            ease: "easeIn"
                        }}
                    />
                )}

                {/* Cup Handle */}
                <path
                    d="M160 90 C175 90, 180 100, 180 115 C180 130, 170 140, 160 140"
                    stroke="var(--color-warm-brown)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    fill="none"
                />

                {/* Cup Body */}
                <mask id="cupMask">
                    <path
                        d="M40 80 H160 V150 C160 170 145 185 125 185 H75 C55 185 40 170 40 150 V80 Z"
                        fill="white"
                    />
                </mask>

                {/* Cup Background (Empty) */}
                <path
                    d="M40 80 H160 V150 C160 170 145 185 125 185 H75 C55 185 40 170 40 150 V80 Z"
                    fill="rgba(255, 255, 255, 0.3)"
                    stroke="var(--color-warm-brown)"
                    strokeWidth="4"
                />

                {/* Coffee Liquid */}
                <g mask="url(#cupMask)">
                    <motion.rect
                        x="40"
                        y={185} // Start from bottom
                        width="120"
                        height={105} // Max height
                        fill="var(--color-warm-brown)"
                        initial={{ height: 0, y: 0 }}
                        animate={{
                            height: progress * 105,
                            y: -progress * 105
                        }}
                        transition={{ type: "tween", ease: "linear", duration: 0.5 }}
                    />

                    {/* Liquid Surface Ripple (optional, simple line) */}
                    <motion.path
                        d="M40 0 H160"
                        stroke="var(--color-sand)"
                        strokeWidth="2"
                        strokeOpacity="0.5"
                        initial={{ y: 185 }}
                        animate={{ y: 185 - (progress * 105) }}
                        transition={{ type: "tween", ease: "linear", duration: 0.5 }}
                    />
                </g>

                {/* Cup Outline (to cover liquid edges) */}
                <path
                    d="M40 80 H160 V150 C160 170 145 185 125 185 H75 C55 185 40 170 40 150 V80 Z"
                    fill="none"
                    stroke="var(--color-warm-brown)"
                    strokeWidth="4"
                    className="z-10"
                />

                {/* Saucer */}
                <path
                    d="M30 185 H170"
                    stroke="var(--color-warm-brown)"
                    strokeWidth="4"
                    strokeLinecap="round"
                />

            </svg>
        </div>
    );
}
