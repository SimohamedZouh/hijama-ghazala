import React from "react";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MountainRidges } from "@/components/decor/MountainRidges";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function OurikaSection() {
  const { ourikaSection } = homeContent;

  return (
    <section className="relative overflow-hidden bg-[#C9DCDC]">
      <MountainRidges className="pointer-events-none absolute inset-0 h-full w-full" />

      <Container className="relative z-10 pb-40 pt-14 text-center md:pb-56 md:pt-20">
        <h2 className="text-3xl font-bold text-teal-deep md:text-5xl">
          {ourikaSection.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg font-medium text-teal-deep/90 md:text-xl">
          {ourikaSection.desc}
        </p>
        <div className="mt-8">
          <ButtonLink href={siteConfig.location.mapsUrl} variant="primary" external>
            <MapPin className="size-5" strokeWidth={1.5} aria-hidden="true" />
            {ourikaSection.buttonText}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
