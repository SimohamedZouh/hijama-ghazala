import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { siteConfig } from "@/content/site";
import { Text } from "@/components/ui/Text";

export const metadata = {
  title: `من نحن | ${siteConfig.name}`,
  description: "تعرف على مركز أبو أويس وخبرة 10 سنوات في العلاجات الطبيعية بأوريكة.",
};

export default function AboutPage() {
  return (
    <main>
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">من نحن</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            <Text>{siteConfig.intro}</Text>
          </p>
        </Container>
      </Section>
      <Section>
        <Container className="text-center py-12">
          <p className="text-sm text-ink/70">
            [سيتم بناء المحتوى الكامل في المرحلة 8]
          </p>
        </Container>
      </Section>
    </main>
  );
}
