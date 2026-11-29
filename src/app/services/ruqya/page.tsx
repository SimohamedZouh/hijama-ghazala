import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { services } from "@/content/services";

export const metadata = {
  title: `الرقية الشرعية | مركز أبو أويس`,
  description: "جلسات رقية شرعية وفق هدي الكتاب والسنة في سرية تامة بأوريكة.",
};

export default function RuqyaPage() {
  const service = services.find((s) => s.slug === "ruqya")!;

  return (
    <main>
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">{service.name}</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">{service.summary}</p>
        </Container>
      </Section>
      <Section>
        <Container className="text-center py-12">
          <p className="text-sm text-ink/70">
            [سيتم بناء المحتوى الكامل في المرحلة 7]
          </p>
        </Container>
      </Section>
    </main>
  );
}
