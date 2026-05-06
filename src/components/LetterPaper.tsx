import { ReactNode } from "react";

interface LetterPaperProps {
  children: ReactNode;
  className?: string;
}

export default function LetterPaper({ children, className = "" }: LetterPaperProps) {
  return (
    <div className="relative w-full max-w-2xl mx-auto z-10 my-10" style={{ filter: "drop-shadow(0 20px 30px rgba(44, 30, 22, 0.4))" }}>
      
      {/* Top Scroll Cylinder (Polished Dark Wood & Gold) */}
      <div 
        className="absolute -top-6 -left-4 -right-4 md:-left-8 md:-right-8 h-14 md:h-16 z-20 flex justify-between items-center"
        style={{
          // Smooth, polished mahogany wood gradient
          background: "linear-gradient(to bottom, #2d1810 0%, #4a2c1d 20%, #6b442b 50%, #3d2215 80%, #1a0d08 100%)",
          borderRadius: "10px",
          boxShadow: "0 15px 25px -5px rgba(0,0,0,0.7), inset 0 2px 4px rgba(255,255,255,0.15)"
        }}
      >
        {/* Left Gold End Cap */}
        <div 
          className="w-6 h-[110%] -ml-3 rounded-full flex items-center justify-center overflow-hidden"
          style={{ 
            background: "linear-gradient(to bottom, #b8860b 0%, #ffd700 30%, #fff8dc 50%, #daa520 70%, #8b6508 100%)",
            boxShadow: "inset -2px 0 6px rgba(0,0,0,0.6), 4px 0 8px rgba(0,0,0,0.5)",
            border: "2px solid #5c4305"
          }}
        >
          {/* Smooth carved spiral illusion instead of pixelated repeating rings */}
          <div className="w-3 h-8 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(92,67,5,0.2) 0%, rgba(92,67,5,0.8) 80%, #2e2102 100%)" }}></div>
        </div>
        
        {/* Right Gold End Cap */}
        <div 
          className="w-6 h-[110%] -mr-3 rounded-full flex items-center justify-center overflow-hidden"
          style={{ 
            background: "linear-gradient(to bottom, #b8860b 0%, #ffd700 30%, #fff8dc 50%, #daa520 70%, #8b6508 100%)",
            boxShadow: "inset 2px 0 6px rgba(0,0,0,0.6), -4px 0 8px rgba(0,0,0,0.5)",
            border: "2px solid #5c4305"
          }}
        >
          <div className="w-3 h-8 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(92,67,5,0.2) 0%, rgba(92,67,5,0.8) 80%, #2e2102 100%)" }}></div>
        </div>
      </div>

      {/* Main Unrolled Parchment (Soft Watercolor Paper) */}
      <div 
        className={`bg-[#fdf8ed] p-5 pt-12 pb-14 sm:p-8 md:p-16 relative transition-all duration-300 ${className}`}
        style={{
          borderRadius: "4px",
          // Deep, soft edge shading to simulate a smooth, unrolling curve without harsh lines
          boxShadow: `
            inset 20px 0 30px -15px rgba(160, 107, 60, 0.2),
            inset -20px 0 30px -15px rgba(160, 107, 60, 0.2),
            inset 0 0 100px rgba(139, 90, 43, 0.1)
          `,
          // Very low frequency noise for a soft watercolor/fiber paper texture rather than static pixels
          backgroundImage: `
            linear-gradient(to right, rgba(139,90,43,0.08) 0%, transparent 15%, transparent 85%, rgba(139,90,43,0.08) 100%),
            url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.015' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.04'/%3E%3C/svg%3E")
          `
        }}
      >
        <div className="relative z-10">
          {children}
        </div>
      </div>

      {/* Bottom Scroll Cylinder (Polished Dark Wood & Gold) */}
      <div 
        className="absolute -bottom-6 -left-4 -right-4 md:-left-8 md:-right-8 h-14 md:h-16 z-20 flex justify-between items-center"
        style={{
          // Reverse gradient for bottom lighting
          background: "linear-gradient(to top, #1a0d08 0%, #3d2215 20%, #6b442b 50%, #4a2c1d 80%, #2d1810 100%)",
          borderRadius: "10px",
          boxShadow: "0 -15px 25px -5px rgba(0,0,0,0.7), inset 0 -2px 4px rgba(255,255,255,0.15)"
        }}
      >
        <div 
          className="w-6 h-[110%] -ml-3 rounded-full flex items-center justify-center overflow-hidden"
          style={{ 
            background: "linear-gradient(to top, #b8860b 0%, #ffd700 30%, #fff8dc 50%, #daa520 70%, #8b6508 100%)",
            boxShadow: "inset -2px 0 6px rgba(0,0,0,0.6), 4px 0 8px rgba(0,0,0,0.5)",
            border: "2px solid #5c4305"
          }}
        >
          <div className="w-3 h-8 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(92,67,5,0.2) 0%, rgba(92,67,5,0.8) 80%, #2e2102 100%)" }}></div>
        </div>
        <div 
          className="w-6 h-[110%] -mr-3 rounded-full flex items-center justify-center overflow-hidden"
          style={{ 
            background: "linear-gradient(to top, #b8860b 0%, #ffd700 30%, #fff8dc 50%, #daa520 70%, #8b6508 100%)",
            boxShadow: "inset 2px 0 6px rgba(0,0,0,0.6), -4px 0 8px rgba(0,0,0,0.5)",
            border: "2px solid #5c4305"
          }}
        >
          <div className="w-3 h-8 rounded-full" style={{ background: "radial-gradient(ellipse at center, rgba(92,67,5,0.2) 0%, rgba(92,67,5,0.8) 80%, #2e2102 100%)" }}></div>
        </div>
      </div>

    </div>
  );
}
