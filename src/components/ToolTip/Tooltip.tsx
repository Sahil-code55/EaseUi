import React from "react";

interface TooltipProps {
  children: React.ReactNode;
  content: React.ReactNode;
}

const Tooltip = ({ children, content }: TooltipProps) => {
  return (
    <div className="relative inline-flex group">
      {children}

      <div
        className="
          absolute bottom-full left-1/2 z-50 mb-2
          -translate-x-1/2
          whitespace-nowrap
          rounded-lg
          bg-gray-900
          px-3 py-2
          text-xs font-medium text-white
          shadow-lg
          opacity-0 invisible
          transition-all duration-200
          group-hover:visible group-hover:opacity-100
        "
      >
        {content}

        <span
          className="
            absolute -bottom-1 left-1/2
            h-2 w-2
            -translate-x-1/2
            rotate-45
            bg-gray-900
          "
        />
      </div>
    </div>
  );
};

export default Tooltip