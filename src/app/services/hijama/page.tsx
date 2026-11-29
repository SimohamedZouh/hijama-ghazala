import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { services, hijamaDetails } from "@/content/services";

export const metadata = {
  title: `الحجامة العامة | مركز أبو أويس`,
  description: "الحجامة العامة الجافة والرطبة وفق مراجع علمية ونقاط مدروسة بأوريكة.",
};

export default function HijamaPage() {
  const service = services.find((s) => s.slug === "hijama")!;

  return (
    <main className="pb-16 md:pb-0">
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{service.name}</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">{service.summary}</p>
        </Container>
      </Section>
      <Section>
        <Container className="text-center py-12">
          <p className="text-sm text-ink/70">
            [سيتم بناء المحتوى الكامل في المرحلة 6]
          </p>
        </Container>
      </Section>

      <MobileStickyBar
        price={service.price}
        bookingUrl={`/booking?service=${encodeURIComponent(service.name)}`}
        note={hijamaDetails.bookingMode}
      />
    </main>
  );
}
