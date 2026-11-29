import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { siteConfig } from "@/content/site";

export const metadata = {
  title: `حجز موعد | ${siteConfig.name}`,
  description: "احجز موعدك لخدمات الحجامة والتدليك والرقية والحصة الشاملة عبر واتساب مباشرة.",
};

export default function BookingPage() {
  return (
    <main>
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">حجز موعد</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            {siteConfig.booking.reassurance}
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="text-center py-12">
          <p className="text-sm text-ink/70">
            [سيتم بناء نموذج الحجز التفاعلي في المرحلة 4]
          </p>
        </Container>
      </Section>
    </main>
  );
}
