import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { faqs, faqGroups } from "@/content/faq";

export const metadata = {
  title: `الأسئلة الشائعة | مركز أبو أويس`,
  description: "أجوبة شاملة عن كل ما يخص الحجامة، مدة الجلسة، الألم، الموانع، واستقبال النساء.",
};

export default function FaqPage() {
  return (
    <main>
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">الأسئلة الشائعة</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            كل ما تود معرفته عن الحجامة والعلاجات الطبيعية قبل زيارتك الأولى.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-3xl space-y-8 py-6">
          {faqGroups.map((group) => {
            const groupFaqs = faqs.filter((f) => f.group === group.id);
            return (
              <div key={group.id} className="space-y-4">
                <h2 className="text-xl md:text-2xl font-bold text-teal border-b border-gold/30 pb-2">
                  {group.title}
                </h2>
                <div className="space-y-3">
                  {groupFaqs.map((faq, idx) => (
                    <details
                      key={idx}
                      className="group rounded-[8px] border border-line bg-paper-2 p-4 transition-colors open:bg-paper"
                    >
                      <summary className="flex cursor-pointer items-center justify-between font-semibold text-ink group-hover:text-teal select-none">
                        <span>{faq.q}</span>
                        <span className="text-gold text-lg transition-transform group-open:rotate-180">
                          ▾
                        </span>
                      </summary>
                      <p className="mt-3 text-sm text-ink/85 leading-relaxed border-t border-line/60 pt-3">
                        {faq.a}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            );
          })}
        </Container>
      </Section>
    </main>
  );
}
