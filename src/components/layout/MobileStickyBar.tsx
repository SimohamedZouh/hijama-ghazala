import React from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { cn } from "@/lib/cn";

interface MobileStickyBarProps {
  price: string;
  bookingUrl: string;
  buttonText?: string;
  note?: string;
  className?: string;
}

/**
 * MobileStickyBar - Barre collante en bas d'écran sur mobile
 * pour les pages de service et les offres.
 */
export function MobileStickyBar({
  price,
  bookingUrl,
  buttonText = "احجز الآن",
  note,
  className,
}: MobileStickyBarProps) {
  return (
    <div
      className={cn(
        "fixed bottom-0 inset-x-0 z-40 flex items-center justify-between border-t border-line bg-paper/95 px-5 py-3.5 backdrop-blur-md md:hidden",
        className
      )}
    >
      <div className="flex flex-col">
        <span className="font-display text-lg font-bold text-gold">{price}</span>
        {note && <span className="text-[11px] text-ink/70 -mt-0.5">{note}</span>}
      </div>

      <ButtonLink href={bookingUrl} variant="primary" className="py-2 px-5 text-sm">
        {buttonText}
      </ButtonLink>
    </div>
  );
}
