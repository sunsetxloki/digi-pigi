"use client";

import { useState, useEffect } from "react";
import PixelNatureBackground from "@/components/PixelNatureBackground";
import LetterPaper from "@/components/LetterPaper";
import WaxSealButton from "@/components/WaxSealButton";
import QuillCursor from "@/components/QuillCursor";
import PixelPigeon from "@/components/PixelPigeon";
import { submitLetter } from "./actions";
import { motion, AnimatePresence } from "framer-motion";

type SendPhase = "idle" | "folding" | "flying" | "done";

export default function WritePage() {
  const [phase, setPhase] = useState<SendPhase>("idle");
  const [tokens, setTokens] = useState<{ view_token: string; owner_token: string } | null>(null);
  
  const [date, setDate] = useState("");
  const [senderGender, setSenderGender] = useState<"boy" | "girl">("boy");
  const [isFlapping, setIsFlapping] = useState(false);

  useEffect(() => {
    setDate(new Date().toLocaleDateString("en-US", { year: 'numeric', month: 'long', day: 'numeric' }));
  }, []);

  // Handle pigeon flapping animation
  useEffect(() => {
    let interval: any;
    if (phase === "flying") {
      interval = setInterval(() => {
        setIsFlapping(prev => !prev);
      }, 150);
    } else {
      setIsFlapping(false);
    }
    return () => clearInterval(interval);
  }, [phase]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    // Start folding animation immediately
    setPhase("folding");
    
    try {
      const result = await submitLetter(formData);
      setTokens(result);
      
      // Wait for fold animation to complete (1s) before flying
      setTimeout(() => {
        setPhase("flying");
        
        // Flight takes 2.5s, then show done state
        setTimeout(() => {
          setPhase("done");
        }, 3000);
      }, 1200);

    } catch (error) {
      console.error(error);
      alert("Failed to seal the letter. Please try again.");
      setPhase("idle");
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Copied to clipboard!");
  };

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-4 sm:p-8 overflow-x-hidden">
      <PixelNatureBackground gender={senderGender} />
      <QuillCursor />

      <div className="z-10 w-full mb-4 sm:mb-8 text-center md:w-2/3 md:ml-auto" style={{ textShadow: "0 2px 10px rgba(255,255,255,0.8)" }}>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-bold text-[var(--color-ink)] drop-shadow-md mb-2 tracking-wide">Digi-Pigi</h1>
        <p className="text-sm sm:text-base text-[var(--color-ink-light)] font-bold italic font-playfair">Pen a private letter to someone dear.</p>
      </div>

      <div className="z-10 w-full relative h-[65vh] sm:h-[60vh] flex md:w-2/3 md:ml-auto justify-center">
        <div className="w-full max-w-xl relative">
          <AnimatePresence mode="wait">
            
            {phase === "idle" && (
              <motion.div
                key="form"
                initial={{ rotateX: 90, scaleY: 0, opacity: 0 }}
                animate={{ rotateX: 0, scaleY: 1, opacity: 1 }}
                exit={{ rotateX: 90, scaleY: 0, opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                style={{ originY: 0 }}
                className="w-full h-full absolute"
              >
              <LetterPaper className="quill-area">
                <form onSubmit={handleSubmit} className="flex flex-col space-y-4 sm:space-y-6">
                  <div className="flex justify-between items-end border-b border-[rgba(74,54,40,0.2)] pb-2 group">
                    <span className="font-playfair text-lg sm:text-xl text-[var(--color-ink-light)] mr-2 pointer-events-none">Dear,</span>
                    <input 
                      type="text" 
                      name="recipient"
                      required
                      placeholder="their name..."
                      className="flex-1 bg-transparent outline-none font-dancing text-2xl sm:text-3xl text-[var(--color-ink)] placeholder-opacity-40 placeholder-[var(--color-ink-light)] cursor-none"
                    />
                  </div>

                  <textarea 
                    name="body"
                    required
                    placeholder="Write your heart out..."
                    className="w-full h-56 sm:h-80 bg-transparent outline-none font-dancing text-xl sm:text-2xl md:text-3xl leading-relaxed text-[var(--color-ink)] resize-none placeholder-opacity-40 placeholder-[var(--color-ink-light)] custom-scrollbar cursor-none"
                    style={{ lineHeight: "1.8" }}
                  ></textarea>

                  <div className="flex flex-col sm:flex-row justify-between items-end gap-3 sm:gap-4 border-t border-[rgba(74,54,40,0.2)] pt-4 sm:pt-6">
                    <div className="flex items-end w-full sm:w-auto border-b border-[rgba(74,54,40,0.2)] pb-1">
                      <span className="font-playfair text-base sm:text-lg text-[var(--color-ink-light)] mr-2 pointer-events-none">With love,</span>
                      <input 
                        type="text" 
                        name="sender"
                        required
                        placeholder="your name..."
                        className="w-32 bg-transparent outline-none font-dancing text-xl sm:text-2xl text-[var(--color-ink)] placeholder-opacity-40 placeholder-[var(--color-ink-light)] cursor-none"
                      />
                    </div>
                    
                    <input 
                      type="text" 
                      name="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full sm:w-32 text-left sm:text-right bg-transparent outline-none font-playfair italic text-xs sm:text-sm text-[var(--color-ink-light)] border-b border-[rgba(74,54,40,0.2)] pb-1 cursor-none"
                    />
                  </div>

                  <div className="flex justify-center items-center gap-4 sm:gap-6 mt-4 pt-2">
                    <span className="font-playfair text-[var(--color-ink-light)] italic text-xs sm:text-sm">I am a:</span>
                    <label className="flex items-center gap-2 cursor-pointer relative group">
                      <input type="radio" name="senderGender" value="boy" checked={senderGender === "boy"} onChange={() => setSenderGender("boy")} className="peer sr-only" />
                      <div className="w-4 h-4 border border-[var(--color-ink-light)] rounded-full peer-checked:bg-[var(--color-ink)] peer-checked:border-[var(--color-ink)] transition-all flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-[#fdf8ed] rounded-full opacity-0 peer-checked:opacity-100"></div>
                      </div>
                      <span className="font-playfair text-sm sm:text-base text-[var(--color-ink)] peer-checked:font-bold">Boy</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer relative group">
                      <input type="radio" name="senderGender" value="girl" checked={senderGender === "girl"} onChange={() => setSenderGender("girl")} className="peer sr-only" />
                      <div className="w-4 h-4 border border-[var(--color-ink-light)] rounded-full peer-checked:bg-[var(--color-ink)] peer-checked:border-[var(--color-ink)] transition-all flex items-center justify-center">
                        <div className="w-1.5 h-1.5 bg-[#fdf8ed] rounded-full opacity-0 peer-checked:opacity-100"></div>
                      </div>
                      <span className="font-playfair text-sm sm:text-base text-[var(--color-ink)] peer-checked:font-bold">Girl</span>
                    </label>
                  </div>

                  <div className="flex justify-center mt-4 sm:mt-6">
                    <WaxSealButton type="submit" className="cursor-pointer scale-90 sm:scale-100">
                      Seal & Send
                    </WaxSealButton>
                  </div>
                </form>
              </LetterPaper>
            </motion.div>
          )}

          {(phase === "folding" || phase === "flying") && (
            <motion.div
              key="flight-path"
              initial={{ scale: 1, y: 0, opacity: 0 }}
              animate={
                phase === "folding" 
                  ? { scale: 0.3, y: 0, opacity: 1 } 
                  : { scale: 0.1, y: -900, x: 500, opacity: 0 }
              }
              transition={
                phase === "folding" 
                  ? { duration: 1, ease: "easeInOut" } 
                  : { duration: 3, ease: "easeInOut" }
              }
              className="absolute z-20 flex items-center justify-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              {/* The Pigeon! (Follows path smoothly, doesn't spin) */}
              {phase === "flying" && (
                <motion.div
                  initial={{ x: 300, y: -200, scale: 0 }}
                  animate={{ x: 20, y: -80, scale: 2 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="absolute z-30 w-32 h-32"
                >
                  <PixelPigeon isFlapping={isFlapping} />
                </motion.div>
              )}

              {/* The spinning folded letter */}
              <motion.div
                animate={
                  phase === "folding"
                    ? { rotateZ: 5, rotateY: 0, rotateX: 0 }
                    : { rotateZ: 45, rotateY: 720, rotateX: 60 }
                }
                transition={
                  phase === "folding"
                    ? { duration: 1, ease: "easeInOut" }
                    : { duration: 3, ease: "easeInOut" }
                }
                className="w-64 h-40 sm:w-80 sm:h-48 bg-[#d1c1a3] rounded border border-[rgba(74,54,40,0.3)] shadow-xl flex items-center justify-center"
              >
                {/* Wax Seal on the folded envelope */}
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[var(--color-wax)] rounded-full border-2 border-[var(--color-wax-dark)] shadow-inner flex items-center justify-center text-white">
                  <span className="text-xl sm:text-2xl font-playfair italic mt-1">✦</span>
                </div>
              </motion.div>
              
              {/* Magical sparkles trailing the flight path */}
              {phase === "flying" && (
                <>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }} transition={{ duration: 1, delay: 0.2, repeat: Infinity }}
                    className="absolute -bottom-10 -left-10 text-xl sm:text-2xl"
                  >✨</motion.div>
                  <motion.div 
                    initial={{ opacity: 0, scale: 0 }} animate={{ opacity: [0, 1, 0], scale: [0, 1.2, 0] }} transition={{ duration: 1.2, delay: 0.5, repeat: Infinity }}
                    className="absolute -bottom-20 -left-2 text-lg sm:text-xl"
                  >✨</motion.div>
                </>
              )}
            </motion.div>
          )}
          {phase === "done" && tokens && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="w-full absolute"
            >
              <LetterPaper className="text-center">
                <h2 className="text-3xl font-playfair mb-6 text-[var(--color-wax)]">Sent via Pigeon</h2>
                <p className="mb-8 font-dancing text-2xl text-[var(--color-ink)]">Your letter is on its way.</p>
                
                <div className="space-y-6 text-left">
                  <div className="bg-[var(--color-parchment-dark)] p-4 rounded-md border border-[rgba(74,54,40,0.2)]">
                    <p className="text-sm font-playfair font-bold mb-2">💌 Share this link with the recipient:</p>
                    <div className="flex gap-2">
                      <input 
                        readOnly 
                        value={`${window.location.origin}/letter/${tokens.view_token}`} 
                        className="flex-1 bg-transparent border-b border-[var(--color-ink-light)] outline-none font-mono text-xs px-2 py-1"
                      />
                      <button 
                        onClick={() => copyToClipboard(`${window.location.origin}/letter/${tokens.view_token}`)}
                        className="text-xs bg-[var(--color-ink)] text-[var(--color-parchment)] px-3 py-1 rounded cursor-pointer hover:bg-[var(--color-ink-light)]"
                      >
                        Copy
                      </button>
                    </div>
                  </div>

                  <div className="bg-red-50 p-4 rounded-md border border-red-200">
                    <p className="text-sm font-playfair font-bold mb-2 text-red-800">⚠️ Save your owner link! (It will never be shown again)</p>
                    <div className="flex gap-2">
                      <input 
                        readOnly 
                        value={`${window.location.origin}/manage/${tokens.owner_token}`} 
                        className="flex-1 bg-transparent border-b border-red-300 outline-none font-mono text-xs px-2 py-1 text-red-900"
                      />
                      <button 
                        onClick={() => copyToClipboard(`${window.location.origin}/manage/${tokens.owner_token}`)}
                        className="text-xs bg-red-800 text-white px-3 py-1 rounded cursor-pointer hover:bg-red-900"
                      >
                        Copy
                      </button>
                    </div>
                    <p className="text-xs mt-2 text-red-700">You need this link to view or delete the letter later.</p>
                  </div>
                </div>

                <button 
                  onClick={() => {
                    setTokens(null);
                    setPhase("idle");
                  }}
                  className="mt-8 font-playfair text-[var(--color-ink-light)] underline hover:text-[var(--color-ink)] transition-colors cursor-pointer"
                >
                  Write another letter
                </button>
              </LetterPaper>
            </motion.div>
          )}

        </AnimatePresence>
        </div>
      </div>
    </main>
  );
}
