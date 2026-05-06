"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function AmbientBackground() {
  const [motes, setMotes] = useState<any[]>([]);

  useEffect(() => {
    // Generate random dust motes
    const newMotes = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1, // 1 to 5px
      duration: Math.random() * 25 + 15, // 15s to 40s
      delay: Math.random() * 10,
      opacity: Math.random() * 0.3 + 0.05,
    }));
    setMotes(newMotes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-[#160f0a]">
      {/* Heavy vignette shadow for dramatic lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#050301_120%)] opacity-90" />
      
      {/* Noise texture overlay */}
      <div 
        className="absolute inset-0 opacity-[0.12]" 
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` 
        }} 
      />

      {/* Slowly drifting glowing dust motes */}
      {motes.map((mote) => (
        <motion.div
          key={mote.id}
          className="absolute rounded-full bg-[#f3e5c8]"
          style={{
            left: `${mote.x}%`,
            top: `${mote.y}%`,
            width: mote.size,
            height: mote.size,
            opacity: mote.opacity,
            filter: "blur(1px)",
            boxShadow: `0 0 ${mote.size * 2}px rgba(243, 229, 200, 0.8)`,
          }}
          animate={{
            y: [0, -1000], // Drift upwards out of view
            x: [0, 30, -30, 0], // Gentle sway
          }}
          transition={{
            y: {
              duration: mote.duration,
              repeat: Infinity,
              ease: "linear",
              delay: mote.delay,
            },
            x: {
              duration: mote.duration * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              repeatType: "mirror",
              delay: mote.delay,
            }
          }}
        />
      ))}
    </div>
  );
}
