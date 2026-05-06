import { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

interface WaxSealButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
}

export default function WaxSealButton({ children, isLoading, className = "", ...props }: WaxSealButtonProps) {
  return (
    <div className={`relative inline-flex flex-col items-center justify-center ${className}`}>
      <button
        {...props}
        disabled={isLoading || props.disabled}
        className="relative group flex items-center justify-center w-20 h-20 bg-[var(--color-wax)] rounded-full text-white shadow-lg transition-transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:hover:scale-100"
        style={{
          boxShadow: "inset -2px -4px 6px rgba(0,0,0,0.3), 2px 4px 8px rgba(0,0,0,0.2)",
          border: "2px solid var(--color-wax-dark)",
        }}
      >
        <div className="absolute inset-1 rounded-full border border-[rgba(255,255,255,0.2)]"></div>
        {isLoading ? (
          <Loader2 className="w-8 h-8 animate-spin" />
        ) : (
          <span className="text-3xl font-playfair italic mt-1">✦</span>
        )}
      </button>
      <span className="mt-3 font-playfair font-medium text-[var(--color-wax)] text-lg tracking-wide uppercase">
        {children}
      </span>
    </div>
  );
}
