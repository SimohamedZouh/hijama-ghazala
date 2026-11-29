import React from "react";
import { siteConfig } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/**
 * WhatsAppFloat - Bouton rond flottant en bas à gauche de l'écran (RTL)
 */
export function WhatsAppFloat() {
  return (
    <a
      href={siteConfig.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل معنا مباشرة عبر واتساب"
      className="fixed bottom-6 left-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-ink shadow-lg transition-transform hover:scale-105 active:scale-95 border border-wa/40 cursor-pointer"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
