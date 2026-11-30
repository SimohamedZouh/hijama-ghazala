import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { Text } from "@/components/ui/Text";
import { homeContent } from "@/content/home";

export function HygieneSection() {
  const { hygiene } = homeContent;

  return (
    <Section className="border-b border-line bg-paper">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photo d'outils emballés */}
          <div className="lg:col-span-5">
            <PhotoPlaceholder label={hygiene.photo} aspect="landscape" />
          </div>

          {/* Liste à filets dorés */}
          <div className="lg:col-span-7">
            <h2 className="mb-6 text-3xl font-bold md:text-4xl">{hygiene.title}</h2>
            <ul className="divide-y divide-gold/40 border-y border-gold/40">
              {hygiene.points.map((point) => (
                <li key={point} className="py-4 text-base text-ink/90">
                  <Text>{point}</Text>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
