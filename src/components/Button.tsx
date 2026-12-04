import React from "react";

interface ButtonProps {
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children = "Reserve your table",
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        group relative inline-flex items-stretch
        overflow-hidden isolate
        border border-primary
        bg-primary text-text-light
        transition-colors duration-350
        ease-[cubic-bezier(0.22,1,0.36,1)]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {/* Cream wipe overlay */}
      <span
        className="
          absolute inset-0 -z-10
          origin-right scale-x-0
          bg-background-light
          transition-transform duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:scale-x-100
          group-focus-visible:scale-x-100
        "
      />

      {/* Button label */}
      <span
        className="
          flex items-center
          px-5 py-3
          font-body text-sm font-bold
          uppercase tracking-normal
          whitespace-nowrap
          transition-colors duration-350
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:text-primary
          group-focus-visible:text-primary
        "
      >
        {children}
      </span>

      {/* Arrow container */}
      <span
        className="
          flex w-12 shrink-0
          items-center justify-center
          bg-background-light
          text-primary
        "
      >
        <span
          className="
            text-2xl leading-none
            transition-transform duration-500
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-hover:-rotate-45
            group-focus-visible:-rotate-45
          "
        >
          ↗
        </span>
      </span>
    </button>
  );
}
