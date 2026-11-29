/**
 * Navigation du site — مركز أبو أويس للحجامة والطب البديل
 */
export const navigation = {
  main: [
    { name: "الرئيسية", href: "/" },
    { name: "من نحن", href: "/about" },
    { name: "الخدمات", href: "/services/hijama" },
    { name: "العروض", href: "/offers/comprehensive" },
    { name: "الأسئلة الشائعة", href: "/faq" },
    { name: "اتصل بنا", href: "/contact" },
  ],
  services: [
    { name: "الحجامة العامة", href: "/services/hijama" },
    { name: "التدليك العلاجي", href: "/services/massage" },
    { name: "الرقية الشرعية", href: "/services/ruqya" },
    { name: "الحصة الشاملة", href: "/offers/comprehensive" },
  ],
  cta: {
    booking: { name: "احجز موعدك", href: "/booking" },
    whatsapp: { name: "تواصل عبر واتساب", href: "https://wa.me/212677306373" },
  },
} as const;
