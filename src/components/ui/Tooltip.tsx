import React, { useState, useRef } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../utils/cn";

interface TooltipProps {
  children: React.ReactNode;
  content: string;
  position?: "right" | "top" | "bottom" | "left";
}

export const Tooltip: React.FC<TooltipProps> = ({ children, content, position = "right" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const triggerRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      let top = 0;
      let left = 0;

      // Simple positioning logic
      switch (position) {
        case "right":
          top = rect.top + rect.height / 2;
          left = rect.right + 8; // 8px gap
          break;
        case "left":
          top = rect.top + rect.height / 2;
          left = rect.left - 8;
          break;
        case "top":
          top = rect.top - 8;
          left = rect.left + rect.width / 2;
          break;
        case "bottom":
          top = rect.bottom + 8;
          left = rect.left + rect.width / 2;
          break;
      }

      setCoords({ top, left });
    }
  };

  const handleMouseEnter = () => {
    updatePosition();
    setIsVisible(true);
  };

  return (
    <div 
      ref={triggerRef}
      className="relative flex items-center"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && createPortal(
        <div
          className={cn(
            "fixed z-[9999] px-2 py-1 text-xs font-medium text-white bg-gray-900 rounded shadow-lg whitespace-nowrap pointer-events-none animate-fade-in",
            // Adjust positioning to center the tooltip relative to the calculated coords
            position === "right" && "-translate-y-1/2",
            position === "left" && "-translate-x-full -translate-y-1/2",
            position === "top" && "-translate-x-1/2 -translate-y-full",
            position === "bottom" && "-translate-x-1/2"
          )}
          style={{
            top: `${coords.top}px`,
            left: `${coords.left}px`,
          }}
        >
          {content}
          {/* Arrow (Optional - simplified for Portal version, often skipped or needs complex math) */}
          <div 
            className={cn(
              "absolute w-2 h-2 bg-gray-900 rotate-45",
              position === "right" && "left-[-4px] top-1/2 -translate-y-1/2",
              position === "left" && "right-[-4px] top-1/2 -translate-y-1/2",
              position === "top" && "bottom-[-4px] left-1/2 -translate-x-1/2",
              position === "bottom" && "top-[-4px] left-1/2 -translate-x-1/2"
            )}
          />
        </div>,
        document.body
      )}
    </div>
  );
};
