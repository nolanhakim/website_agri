import React from "react";

interface AgriLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md";
}

export function AgriLogo({ variant = "dark", size = "md" }: AgriLogoProps) {
  const height = size === "sm" ? "h-7" : "h-9";

  return (
    <img
      src="/asset/logo-agri.svg"
      alt="AGRI"
      className={`${height} w-auto shrink-0 select-none ${
        variant === "light" ? "brightness-0 invert" : ""
      }`}
    />
  );
}
