import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TopoLines } from "@/components/decor/TopoLines";
import { siteConfig } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export const metadata = {
  title: `اتصل بنا | ${siteConfig.name}`,
  description: "تواصل مع مركز أبو أويس في أوريكة (بوميا) للحجز والاستفسار.",
};

export default function ContactPage() {
  return (
    <main>
      <Section className="relative overflow-hidden bg-paper-2 border-b border-line">
        <TopoLines tone="gold" className="opacity-30" />
        <Container className="relative z-10 text-center py-12">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">اتصل بنا</h1>
          <p className="text-lg text-ink/80 max-w-2xl mx-auto">
            مرحباً بكم في مركزنا بأوريكة (بوميا). نسعد باستقبالكم والإجابة عن كل استفساراتكم.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="max-w-4xl py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* معلومات التواصل */}
            <div className="rounded-[8px] border border-line bg-paper-2 p-6 md:p-8 space-y-6">
              <h2 className="text-2xl font-bold text-teal">معلومات الاتصال</h2>
              <ul className="space-y-4 text-base">
                <li className="flex items-start gap-3">
                  <MapPin size={22} className="text-gold shrink-0 mt-1" />
                  <div>
                    <strong className="block text-ink">العنوان:</strong>
                    <span className="text-sm text-ink/80">{siteConfig.location.address}</span>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={22} className="text-gold shrink-0 mt-1" />
                  <div>
                    <strong className="block text-ink">الهاتف المباشر:</strong>
                    <a
                      href={`tel:${siteConfig.contact.phoneDisplay}`}
                      className="text-teal font-medium hover:underline"
                      dir="ltr"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <WhatsAppIcon size={22} className="text-wa shrink-0 mt-1" />
                  <div>
                    <strong className="block text-ink">واتساب:</strong>
                    <a
                      href={siteConfig.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal font-medium hover:underline"
                    >
                      تواصل فوري عبر واتساب
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={22} className="text-gold shrink-0 mt-1" />
                  <div>
                    <strong className="block text-ink">البريد الإلكتروني:</strong>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-teal font-medium hover:underline text-sm"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* أوقات العمل */}
            <div className="rounded-[8px] border border-line bg-paper-2 p-6 md:p-8 space-y-6 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-teal flex items-center gap-2 mb-4">
                  <Clock size={24} className="text-gold" />
                  <span>أوقات العمل</span>
                </h2>
                <div className="space-y-3 text-sm text-ink/85">
                  <p className="text-base font-bold text-teal">{siteConfig.hours.general}</p>
                  <p className="border-t border-line pt-2">
                    <strong>الرجال:</strong> {siteConfig.hours.men}
                  </p>
                  <p className="border-t border-line pt-2">
                    <strong>النساء:</strong> {siteConfig.hours.women}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex flex-col gap-3">
                <ButtonLink href="/booking" variant="primary" className="w-full text-center">
                  احجز موعدك الآن
                </ButtonLink>
                <ButtonLink
                  href={siteConfig.location.mapsUrl}
                  variant="outline"
                  className="w-full text-center"
                  external
                >
                  الاتجاهات على Google Maps
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
