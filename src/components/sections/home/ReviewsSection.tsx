import React from "react";
import { Star } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { homeContent } from "@/content/home";
import { siteConfig } from "@/content/site";

export function ReviewsSection() {
  const { reviews } = homeContent;
  const items = siteConfig.reviews.items;

  return (
    <Section className="border-b border-line bg-paper">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <span
                dir="ltr"
                className="font-display text-5xl font-bold tabular-nums text-gold md:text-6xl"
              >
                {reviews.rating}
              </span>
              <Star
                className="size-8 fill-gold text-gold"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <p className="mt-2 font-display text-xl text-teal">{reviews.countLine}</p>
          </div>

          <ButtonLink href={siteConfig.reviews.url} variant="outline" external>
            {reviews.cta}
          </ButtonLink>
        </div>

        {items.length > 0 && (
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
            {items.map((item) => (
              <article
                key={`${item.author}-${item.text.slice(0, 20)}`}
                className="w-[85%] shrink-0 snap-start rounded-[8px] border border-line bg-paper-2 p-6 sm:w-[46%] lg:w-[32%]"
              >
                <div className="mb-4 flex items-center gap-1 text-gold" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} className="size-4 fill-gold" strokeWidth={1.5} />
                  ))}
                </div>
                <p className="text-base text-ink/85">{item.text}</p>
                <p className="mt-3 font-display text-sm font-bold text-teal">{item.author}</p>
              </article>
            ))}
          </div>
        )}
      </Container>
    </Section>
  );
}
