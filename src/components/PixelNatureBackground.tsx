"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface PixelNatureBackgroundProps {
  gender?: "boy" | "girl" | "default";
}

export default function PixelNatureBackground({ gender = "default" }: PixelNatureBackgroundProps) {
  const [leaves, setLeaves] = useState<any[]>([]);

  useEffect(() => {
    // Generate some pixel falling leaves
    const newLeaves = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // starting X %
      size: Math.random() > 0.5 ? 4 : 6, // 4px or 6px square (pixel style)
      duration: Math.random() * 5 + 5, // 5s to 10s fall
      delay: Math.random() * 10,
      color: Math.random() > 0.5 ? "#4ade80" : "#22c55e", // Light or dark pixel green
    }));
    setLeaves(newLeaves);
  }, []);

  const getBackgroundImage = () => {
    if (gender === "boy") return "url('/pixel-bg-boy.png')";
    if (gender === "girl") return "url('/pixel-bg-girl.png')";
    return "url('/pixel-bg.png')";
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Pixel Art Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-bottom bg-no-repeat sm:bg-center"
        style={{ 
          backgroundImage: getBackgroundImage(),
          imageRendering: "pixelated", // Ensure sharp pixels
          transform: "scale(1.05)",
          backgroundPosition: "center 85%" 
        }}
      />
      
      {/* Light vignette so the letter still pops */}
      <div className="absolute inset-0 bg-black/10" />

      {/* Animated Pixel Leaves */}
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{
            left: `${leaf.x}%`,
            top: "-5%", // Start above screen
            width: leaf.size,
            height: leaf.size,
            backgroundColor: leaf.color,
            // Hard pixel shadow to give it depth
            boxShadow: `1px 1px 0 rgba(0,0,0,0.2)`
          }}
          animate={{
            y: ["0vh", "110vh"],
            x: [0, 50, -30, 20],
            rotate: [0, 90, 180, 270] // Pixel rotation
          }}
          transition={{
            y: {
              duration: leaf.duration,
              repeat: Infinity,
              ease: "linear",
              delay: leaf.delay,
            },
            x: {
              duration: leaf.duration * 0.7,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "mirror",
              delay: leaf.delay,
            },
            rotate: {
              duration: leaf.duration * 0.3, // Fast rotation like a fluttering leaf
              repeat: Infinity,
              ease: "linear", // Using linear since steps() isn't typed properly in all FM versions
              delay: leaf.delay,
            }
          }}
        />
      ))}
    </div>
  );
}
