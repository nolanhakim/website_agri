import React from "react";

interface AgriLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function AgriLogo({ variant = "dark", size = "md" }: AgriLogoProps) {
  const fill = variant === "dark" ? "#233329" : "#FFFFFF";
  const stroke = variant === "dark" ? "#7D9985" : "#7D9985";
  const textColor = variant === "dark" ? "text-[#233329]" : "text-white";
  const iconSize = size === "sm" ? "w-7 h-7" : "w-8 h-8";
  const textSize = size === "sm" ? "text-lg" : "text-[20px]";

  return (
    <span className="inline-flex items-center gap-2 select-none">
      <svg
        viewBox="0 0 100 94"
        className={`${iconSize} shrink-0`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Stylized 'A' mark with curved botanical blade cutout */}
        <path
          d="M50 8 L88 82 L32 82 L63 59 L50 32 L36 60 C46 54, 56 53, 64 55 C52 60, 39 67, 26 82 L12 82 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`${textSize} font-heading font-extrabold tracking-[0.06em] uppercase leading-none ${textColor}`}
      >
        AGRI
      </span>
    </span>
  );
}
