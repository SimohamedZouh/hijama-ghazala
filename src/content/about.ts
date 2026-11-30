import { siteConfig } from "@/content/site";

/**
 * Contenu de la page « من نحن » (/about)
 * Sources : docs/01-infos-centre.md, docs/03-contenu-detaille.md (§1.ج) et docs/04-maquettes-pages.md (§ À propos)
 */
export const aboutPageContent = {
  metadata: {
    title: `من نحن | ${siteConfig.name}`,
    description: `${siteConfig.shortName} — في أوريكة منذ ${siteConfig.openedYear}. ${siteConfig.intro}`,
  },
  hero: {
    title: `${siteConfig.shortName} — في أوريكة منذ ${siteConfig.openedYear}`,
    subtitle: siteConfig.intro,
    photo: "[صورة حقيقية: الواجهة]",
  },
  story: {
    title: "قصتنا",
    bio: "أبو أويس، معالج بالحجامة والطب البديل منذ 10 سنوات، وصاحب المركز في أوريكة منذ مارس 2020.",
    distinction: siteConfig.distinction,
    quote: siteConfig.owner.story,
    photo: "[صورة أبو أويس]",
  },
  formation: {
    title: "التكوين والشهادات",
    summary: siteConfig.owner.formation,
    cards: [
      "[للتأكيد: صورة شهادة 1]",
      "[للتأكيد: صورة شهادة 2]",
      "[للتأكيد: صورة شهادة 3]",
    ] as const,
  },
  stats: [
    { number: String(siteConfig.openedYear), label: "سنة الافتتاح" },
    { number: String(siteConfig.owner.experienceYears), label: "سنوات خبرة" },
    { number: "[للتأكيد: عدد الجلسات]", label: "جلسة منذ الافتتاح", isPlaceholder: true },
    { number: siteConfig.reviews.googleCount, label: "تقييم 5★ على Google" },
  ] as const,
  femaleTherapist: {
    title: "المعالِجة",
    badge: "استقبال النساء بالموعد",
    nameLabel: "الاسم",
    name: siteConfig.femaleTherapist.name,
    experienceLabel: "الخبرة",
    experience: siteConfig.femaleTherapist.experience,
    note: siteConfig.femaleTherapist.note,
    photo: "[صورة حقيقية: غرفة العلاج]",
    cta: "احجز موعدك",
  },
  principles: {
    title: "مبادئنا",
    items: siteConfig.principles,
    disclaimer: siteConfig.disclaimer,
  },
} as const;
