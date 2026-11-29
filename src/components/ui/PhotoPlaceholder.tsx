import React from "react";
import { cn } from "@/lib/cn";

interface PhotoPlaceholderProps {
  label: string;
  className?: string;
  aspect?: "arch" | "landscape" | "portrait" | "square";
  fluted?: boolean;
}

export function PhotoPlaceholder({
  label,
  className,
  aspect = "landscape",
  fluted = false,
}: PhotoPlaceholderProps) {
  const aspectClasses = {
    arch: "arch aspect-[3/4] w-full",
    landscape: "aspect-[16/10] w-full rounded-[8px]",
    portrait: "aspect-[3/4] w-full rounded-[8px]",
    square: "aspect-square w-full rounded-[8px]",
  };

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center border border-line bg-paper-2 p-4 text-center",
        aspectClasses[aspect],
        fluted && "fluted",
        className
      )}
    >
      <span className="tbc text-xs md:text-sm">
        {label.startsWith("[") ? label : `[صورة حقيقية: ${label}]`}
      </span>
    </div>
  );
}
