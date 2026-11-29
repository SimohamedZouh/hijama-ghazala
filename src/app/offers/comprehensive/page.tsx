import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { comprehensiveOffer } from "@/content/services";

export const metadata = {
  title: `الحصة الشاملة (150 درهم) | مركز أبو أويس`,
  description: "أربع علاجات في حصة واحدة: تدليك تمهيدي، حجامة، فوطة نارية، وتقويم العمود الفقري.",
};

export default function ComprehensiveOfferPage() {
  return (
    <main className="pb-16 md:pb-0">
      <Section className="relative overflow-hidden bg-teal-deep text-paper border-b border-teal/40">
        <TopoLines tone="cream" className="opacity-20" />
        <Container className="relative z-10 text-center py-12">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-gold/20 text-gold mb-3 border border-gold/40">
            العرض الدائم الأوفر
          </span>
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{comprehensiveOffer.name}</h1>
          <p className="text-2xl md:text-3xl font-display font-bold text-gold mb-3">
            {comprehensiveOffer.price}
          </p>
          <p className="text-sm md:text-base text-paper/80 max-w-xl mx-auto">
            {comprehensiveOffer.summary}
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="text-center py-12">
          <p className="text-sm text-ink/70">
            [سيتم بناء المحتوى الكامل في المرحلة 7]
          </p>
        </Container>
      </Section>

      <MobileStickyBar
        price={comprehensiveOffer.price}
        bookingUrl={`/booking?service=${encodeURIComponent(comprehensiveOffer.name)}`}
        note="أربع علاجات مدمجة"
      />
    </main>
  );
}
