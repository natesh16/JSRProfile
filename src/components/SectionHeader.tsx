import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  theme = "light",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const titleColor = theme === "dark" ? "text-white" : "text-navy-900";
  const subColor = theme === "dark" ? "text-muted-silver" : "text-charcoal/80";

  return (
    <div className={`max-w-3xl ${isCenter ? "mx-auto text-center" : ""}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.14em] ${
          theme === "dark"
            ? "bg-white/10 text-brand-red-light border border-white/10"
            : "bg-brand-red/10 text-brand-red"
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-brand-red" />
        {eyebrow}
      </div>
      <h2
        className={`mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15] ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base sm:text-lg leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
