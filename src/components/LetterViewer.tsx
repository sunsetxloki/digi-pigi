"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LetterPaper from "./LetterPaper";

interface LetterData {
  recipient: string;
  body: string;
  sender: string;
  date: string;
}

export default function LetterViewer({ letter }: { letter: LetterData }) {
  const [phase, setPhase] = useState<"closed" | "opening" | "open">("closed");

  const handleOpen = () => {
    if (phase !== "closed") return;
    setPhase("opening");
    // After envelope animation completes, show the actual letter
    setTimeout(() => {
      setPhase("open");
    }, 1500); // Wait for flap to open (0.6s) and letter to slide up (0.8s) + margin
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto flex items-center justify-center min-h-[60vh] z-10">
      <AnimatePresence mode="wait">
        {phase !== "open" ? (
          <motion.div
            key="envelope"
            exit={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="flex flex-col items-center"
          >
            <p className="mb-8 font-playfair text-[var(--color-ink-light)] italic text-lg opacity-80">
              A letter awaits you...
            </p>
            <div 
              className="relative w-72 sm:w-96 h-48 sm:h-64 cursor-pointer group hover:scale-[1.02] transition-transform duration-300" 
              onClick={handleOpen}
            >
              {/* Back of envelope */}
              <div className="absolute inset-0 bg-[#d1c1a3] rounded-sm shadow-md border border-[rgba(74,54,40,0.1)]" />
              
              {/* Letter peeking out */}
              <motion.div 
                className="absolute left-4 right-4 bg-[var(--color-parchment)] rounded-sm shadow-sm border border-[rgba(74,54,40,0.15)] flex flex-col items-center p-4"
                initial={{ top: "10%", bottom: "5%" }}
                animate={phase === "opening" ? { top: "-60%", bottom: "65%" } : { top: "10%", bottom: "5%" }}
                transition={{ duration: 0.8, delay: 0.4, ease: "backInOut" }}
              >
                 {/* Faint lines to simulate letter content */}
                 <div className="w-full space-y-3 mt-4 opacity-20">
                    <div className="h-2 bg-[var(--color-ink)] w-1/3 rounded-full" />
                    <div className="h-2 bg-[var(--color-ink)] w-full rounded-full" />
                    <div className="h-2 bg-[var(--color-ink)] w-5/6 rounded-full" />
                    <div className="h-2 bg-[var(--color-ink)] w-full rounded-full" />
                 </div>
              </motion.div>

              {/* Envelope Flaps (Bottom, Left, Right) */}
              <div className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none drop-shadow-sm">
                {/* Left flap */}
                <div 
                  className="absolute top-0 bottom-0 left-0 w-[55%] bg-[#dfcdad]" 
                  style={{ clipPath: "polygon(0 0, 100% 50%, 0 100%)", borderRight: "1px solid rgba(0,0,0,0.05)" }} 
                />
                {/* Right flap */}
                <div 
                  className="absolute top-0 bottom-0 right-0 w-[55%] bg-[#dfcdad]" 
                  style={{ clipPath: "polygon(100% 0, 0 50%, 100% 100%)", borderLeft: "1px solid rgba(0,0,0,0.05)" }} 
                />
                {/* Bottom flap */}
                <div 
                  className="absolute top-[20%] bottom-0 left-0 right-0 bg-[#e4d4b6]" 
                  style={{ clipPath: "polygon(0 100%, 50% 0, 100% 100%)", boxShadow: "0 -4px 10px rgba(0,0,0,0.05)" }} 
                />
              </div>

              {/* Top flap */}
              <motion.div 
                className="absolute top-0 left-0 right-0 h-[60%] bg-[#e8d7b9] origin-top z-10"
                style={{ 
                  clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                  filter: "drop-shadow(0 4px 4px rgba(0,0,0,0.1))"
                }}
                initial={{ rotateX: 0 }}
                animate={phase === "opening" ? { rotateX: 180, zIndex: 0 } : { rotateX: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              />

              {/* Recipient Name on Envelope (only visible when closed, on top flap or back) */}
              {phase === "closed" && (
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 text-center opacity-80 pointer-events-none">
                  <span className="font-playfair text-[var(--color-ink-light)] text-sm mb-1 block">To</span>
                  <span className="font-dancing text-2xl text-[var(--color-ink)]">{letter.recipient}</span>
                </div>
              )}

              {/* Wax Seal */}
              <AnimatePresence>
                {phase === "closed" && (
                  <motion.div 
                    className="absolute top-[60%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20"
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div 
                      className="w-14 h-14 sm:w-16 sm:h-16 bg-[var(--color-wax)] rounded-full flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ 
                        border: "2px solid var(--color-wax-dark)", 
                        boxShadow: "inset -2px -4px 6px rgba(0,0,0,0.3), 2px 4px 8px rgba(0,0,0,0.3)" 
                      }}
                    >
                      <span className="text-xl sm:text-2xl font-playfair italic mt-1">✦</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            
            <p className="mt-8 font-playfair text-[var(--color-wax)] text-sm tracking-widest uppercase opacity-70 animate-pulse">
              Click the seal to open
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full"
          >
            <LetterPaper>
              <div className="flex flex-col space-y-6">
                <div className="border-b border-[rgba(74,54,40,0.2)] pb-4">
                  <span className="font-playfair text-xl text-[var(--color-ink-light)] mr-2">Dear,</span>
                  <span className="font-dancing text-4xl text-[var(--color-ink)]">{letter.recipient}</span>
                </div>

                <div 
                  className="w-full min-h-64 font-dancing text-2xl md:text-3xl leading-relaxed text-[var(--color-ink)] whitespace-pre-wrap py-4"
                  style={{ lineHeight: "1.8" }}
                >
                  {letter.body}
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-end gap-4 border-t border-[rgba(74,54,40,0.2)] pt-6">
                  <div className="flex items-end border-b border-[rgba(74,54,40,0.2)] pb-2">
                    <span className="font-playfair text-lg text-[var(--color-ink-light)] mr-2">With love,</span>
                    <span className="font-dancing text-3xl text-[var(--color-ink)]">{letter.sender}</span>
                  </div>
                  
                  <span className="font-playfair italic text-sm text-[var(--color-ink-light)] border-b border-[rgba(74,54,40,0.2)] pb-2">
                    {letter.date}
                  </span>
                </div>
              </div>
            </LetterPaper>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
