import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showTagline?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  className = "",
}: BrandLogoProps) {
  return (
    <div
      className={`inline-flex items-center select-none ${
        variant === "light"
          ? "rounded-xl bg-white/95 px-3.5 py-2 shadow-sm"
          : ""
      } ${className}`}
    >
      <Image
        src="/images/jsr-logo.png"
        alt="JSR Travels Pvt. Ltd. — Smile With Every Mile"
        width={1024}
        height={533}
        priority
        className="h-11 sm:h-12 w-auto object-contain"
      />
    </div>
  );
}
