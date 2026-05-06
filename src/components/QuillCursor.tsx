"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
// @ts-expect-error - no types available
import getCaretCoordinates from "textarea-caret";

export default function QuillCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isTyping, setIsTyping] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [mode, setMode] = useState<"mouse" | "caret">("mouse");
  
  // Use a ref to immediately check typing status inside the mousemove listener
  const isTypingRef = useRef(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // If actively typing, ignore tiny mouse movements so the pen stays glued to the text!
      if (isTypingRef.current) return;

      const target = e.target as HTMLElement;
      const isTextInput = 
        target.tagName === "TEXTAREA" || 
        (target.tagName === "INPUT" && (target as HTMLInputElement).type === "text");

      if (isTextInput) {
        setIsVisible(true);
        setPosition({ x: e.clientX, y: e.clientY });
      } else {
        setIsVisible(false);
      }
    };

    let typingTimeout: NodeJS.Timeout;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.key === "Shift") return;
      
      const activeEl = document.activeElement as HTMLInputElement | HTMLTextAreaElement;
      
      if (activeEl && (activeEl.tagName === "TEXTAREA" || activeEl.tagName === "INPUT")) {
        setMode("caret");
        setIsVisible(true);
        
        // Calculate caret position
        const caretPos = activeEl.selectionEnd || 0;
        const coords = getCaretCoordinates(activeEl, caretPos);
        
        // Get exact bounding rect of the element
        const rect = activeEl.getBoundingClientRect();
        
        setPosition({
          x: rect.left + coords.left - activeEl.scrollLeft,
          y: rect.top + coords.top - activeEl.scrollTop + 24
        });
      }

      isTypingRef.current = true;
      setIsTyping(true);
      clearTimeout(typingTimeout);
      typingTimeout = setTimeout(() => {
        isTypingRef.current = false;
        setIsTyping(false);
      }, 300); // Wait 300ms after last keypress before allowing mouse to take over
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(typingTimeout);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed pointer-events-none z-50 text-4xl"
      style={{
        left: position.x,
        top: position.y,
        transformOrigin: "bottom left",
        marginLeft: "12px", // Shift it to the right of the caret
        marginTop: "-38px"  // Shift it up so the tip aligns with the caret
      }}
      initial={{ rotate: -15 }}
      animate={{ 
        left: position.x,
        top: position.y,
        ...(isTyping ? { 
          rotate: [-15, -25, -5, -20, -15], 
          y: [0, -3, 3, -1, 0] 
        } : { 
          rotate: -15,
          y: 0
        })
      }}
      transition={{
        // Fast snap to caret position, smooth for mouse
        left: { duration: mode === "caret" ? 0.05 : 0 },
        top: { duration: mode === "caret" ? 0.05 : 0 },
        ...(isTyping ? {
          rotate: { duration: 0.15, repeat: Infinity, repeatType: "mirror" },
          y: { duration: 0.15, repeat: Infinity, repeatType: "mirror" }
        } : {
          rotate: { duration: 0.2 }
        })
      }}
    >
      <span className="drop-shadow-md">🖋️</span>
    </motion.div>
  );
}
