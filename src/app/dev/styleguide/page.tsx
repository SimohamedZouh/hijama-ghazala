import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Pill } from "@/components/ui/Pill";
import { GoldRule } from "@/components/ui/GoldRule";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TopoLines } from "@/components/decor/TopoLines";
import { MountainRidges } from "@/components/decor/MountainRidges";

export default function StyleguidePage() {
  const colors = [
    { name: "Teal", token: "bg-teal", hex: "#0B5563", text: "text-paper", desc: "رئيسي، عناوين، أزرار" },
    { name: "Teal Deep", token: "bg-teal-deep", hex: "#0B3F49", text: "text-paper", desc: "أقسام داكنة، فوتر" },
    { name: "Teal Mist", token: "bg-teal-mist", hex: "#9DBEC1", text: "text-ink", desc: "طبقات الجبال" },
    { name: "Gold", token: "bg-gold", hex: "#B08D3C", text: "text-paper", desc: "زخارف، خطوط تضاريس، أسعار" },
    { name: "Leaf", token: "bg-leaf", hex: "#7CB518", text: "text-paper", desc: "لمسات نباتية دقيقة" },
    { name: "Paper", token: "bg-paper", hex: "#F3EDE2", text: "text-ink", border: "border border-line", desc: "خلفية الموقع كاملة" },
    { name: "Paper 2", token: "bg-paper-2", hex: "#EBE3D4", text: "text-ink", border: "border border-line", desc: "خلفية البطاقات والعناصر" },
    { name: "Ink", token: "bg-ink", hex: "#1B2A2F", text: "text-paper", desc: "النصوص والقراءة" },
    { name: "Line", token: "bg-line", hex: "#D9CFBF", text: "text-ink", desc: "فواصل وحدود رفيعة 1px" },
    { name: "WhatsApp", token: "bg-wa", hex: "#25D366", text: "text-ink", desc: "أزرار التواصل واتساب" },
    { name: "Caution", token: "bg-caution", hex: "#8A3B2A", text: "text-paper", desc: "إطار الموانع والتحذيرات" },
  ];

  return (
    <main className="min-h-screen pb-24">
      {/* En-tête */}
      <header className="relative border-b border-line bg-paper-2 py-12">
        <TopoLines tone="gold" className="opacity-40" />
        <Container className="relative z-10 text-center">
          <Pill variant="gold" className="mb-4">
            صفحة التطوير الداخلي — تُحذف في المرحلة 11
          </Pill>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight">
            دليل الهوية البصرية — «عطّار من الأطلس»
          </h1>
          <p className="mt-3 text-lg text-ink/80 max-w-2xl mx-auto">
            مستوحى من جبال الأطلس ووادي أوريكة وصيدلية الأعشاب التقليدية.
            ورق طبيعي، خطوط تضاريس، زجاج مضلّع، بدون ظلال ولا مظهر الذكاء الاصطناعي.
          </p>
        </Container>
      </header>

      {/* 1. لوحة الألوان */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">1. لوحة الألوان (Color Tokens)</h2>
          <p className="text-sm text-ink/70 mb-6">مستخرجة مباشرة من شعار المركز وبيئة أوريكة، بدون أي أبيض صافٍ.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {colors.map((c) => (
              <div key={c.name} className="rounded-[8px] border border-line bg-paper-2 overflow-hidden flex flex-col">
                <div className={`h-20 ${c.token} ${c.border || ""} flex items-center justify-center font-bold text-xs ${c.text}`}>
                  {c.hex}
                </div>
                <div className="p-3 text-xs flex-1 flex flex-col justify-between">
                  <div className="font-bold text-teal">{c.name}</div>
                  <div className="text-ink/70 mt-1 leading-relaxed">{c.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 2. الخطوط والطباعة */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">2. الخطوط والطباعة (Typography)</h2>
          <p className="text-sm text-ink/70 mb-6">العناوين بخط Reem Kufi، والنصوص بخط Tajawal (17px، تباعد أسطر واسع ومريح).</p>

          <div className="space-y-6 rounded-[8px] border border-line bg-paper-2 p-6 md:p-8">
            <div>
              <span className="text-xs text-ink/60 font-mono">H1 (Reem Kufi Bold)</span>
              <h1 className="text-3xl md:text-4xl font-bold mt-1">
                مركز أبو أويس للحجامة والطب البديل — أوريكة
              </h1>
            </div>
            <div>
              <span className="text-xs text-ink/60 font-mono">H2 (Reem Kufi)</span>
              <h2 className="text-2xl md:text-3xl font-semibold mt-1">
                الحجامة والعلاجات الطبيعية بخبرة ونظافة وراحة وأمان
              </h2>
            </div>
            <div>
              <span className="text-xs text-ink/60 font-mono">H3 (Reem Kufi)</span>
              <h3 className="text-xl md:text-2xl font-medium mt-1">
                زيارتك الأولى خطوة بخطوة — استقبال راقٍ وعناية فائقة
              </h3>
            </div>
            <div>
              <span className="text-xs text-ink/60 font-mono">نص القراءة (Tajawal 17px)</span>
              <p className="mt-1 text-base md:text-lg leading-relaxed text-ink/90">
                يقدم المركز خدمات الحجامة الجافة والرطبة والتدليك العلاجي والرقية الشرعية، وفق مراجع علمية
                واستناداً للدراسات والأبحاث القديمة والحديثة في بيئة هادئة ونظيفة.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 3. الأزرار والعناصر التفاعلية */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">3. الأزرار والشارات (Buttons & Pills)</h2>
          <p className="text-sm text-ink/70 mb-6">زوايا 8px ثابتة، بدون أي ظلال، تفاعل واضح بالألوان.</p>

          <div className="flex flex-wrap gap-4 items-center mb-8">
            <ButtonLink href="#booking" variant="primary">
              احجز موعدك الآن
            </ButtonLink>

            <ButtonLink href="https://wa.me/212677306373" variant="whatsapp" external>
              <WhatsAppIcon size={20} />
              <span>تواصل عبر واتساب</span>
            </ButtonLink>

            <ButtonLink href="#services" variant="outline">
              اكتشف الخدمات
            </ButtonLink>
          </div>

          <div className="flex flex-wrap gap-3 items-center">
            <Pill variant="default">قدوم مباشر بدون حجز</Pill>
            <Pill variant="gold">10 سنوات خبرة</Pill>
            <Pill variant="teal">معالِجة خاصة بالنساء</Pill>
            <span className="tbc">100 درهم [للتأكيد: هل السعر ثابت؟]</span>
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 4. خطوط التضاريس (TopoLines) */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">4. خطوط التضاريس (Topographic Lines)</h2>
          <p className="text-sm text-ink/70 mb-6">28 منحنى مغلقاً ومتموجاً، مستوحاة من خرائط جبال الأطلس (تون ذهبي وتون كريمي).</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Ton doré sur fond papier */}
            <div className="relative h-64 rounded-[8px] border border-line bg-paper overflow-hidden p-6 flex flex-col justify-end">
              <TopoLines tone="gold" />
              <div className="relative z-10">
                <span className="text-xs font-mono text-gold font-bold">تون ذهبي (Tone Gold 25%)</span>
                <p className="text-sm text-ink/80 mt-1">يُستعمل في الهيرو وخلف العناوين على خلفية الورق.</p>
              </div>
            </div>

            {/* Ton crème sur fond teal profond */}
            <div className="relative h-64 rounded-[8px] border border-teal-deep bg-teal-deep text-paper overflow-hidden p-6 flex flex-col justify-end">
              <TopoLines tone="cream" />
              <div className="relative z-10">
                <span className="text-xs font-mono text-teal-mist font-bold">تون كريمي (Tone Cream 15%)</span>
                <p className="text-sm text-paper/80 mt-1">يُستعمل في الفوتر والأقسام الداكنة التيل.</p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 5. تضاريس جبال أوريكة (MountainRidges) */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">5. مشهد جبال أوريكة (Mountain Ridges)</h2>
          <p className="text-sm text-ink/70 mb-6">رسم أحادي اللون بـ 5 طبقات متدرجة يعلوه قمر هادئ لقسم «من قلب أوريكة».</p>

          <div className="rounded-[8px] border border-line overflow-hidden">
            <MountainRidges />
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 6. العناصر المعمارية: القوس والزجاج المضلّع */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">6. الأقواس والزجاج المضلّع (Arch & Fluted Glass)</h2>
          <p className="text-sm text-ink/70 mb-6">أقواس دائرية علوية تحاكي العمارة المغربية التقليدية، مع تأثير الزجاج المضلع للخصوصية.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-teal">قوس عادي (.arch)</h4>
              <PhotoPlaceholder label="الواجهة الخارجية للمركز" aspect="arch" />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-teal">قوس مع زجاج مضلع (.arch + .fluted)</h4>
              <PhotoPlaceholder label="غرفة علاج النساء (خصوصية)" aspect="arch" fluted />
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-teal">صورة أفقية (.fluted)</h4>
              <PhotoPlaceholder label="أدوات معقمة ومغلفة" aspect="landscape" fluted />
            </div>
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 7. قائمة الأسعار Apothicaire */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">7. قائمة الأسعار على طريقة العطّار (.leader)</h2>
          <p className="text-sm text-ink/70 mb-6">خطوط نقطية ذهبية تربط الخدمة بالسعر والمدة بدون بطاقات معقدة.</p>

          <div className="max-w-2xl rounded-[8px] border border-line bg-paper-2 p-6 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="font-bold text-teal">الحجامة العامة (الجافة والرطبة)</span>
              <span className="leader" />
              <span className="font-bold text-gold text-lg">100 درهم</span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-bold text-teal">التدليك العلاجي (حسب الطلب)</span>
              <span className="leader" />
              <span className="font-bold text-gold text-lg">ابتداءً من 100 درهم</span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-bold text-teal">الحصة الشاملة (4 علاجات مدمجة)</span>
              <span className="leader" />
              <span className="font-bold text-gold text-lg">150 درهم</span>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="font-bold text-teal">الرقية الشرعية</span>
              <span className="leader" />
              <span className="text-sm text-ink/70">يُحدد بعد التشخيص</span>
            </div>
          </div>
        </Container>
      </Section>

      <GoldRule />

      {/* 8. التحذيرات والموانع القانونية */}
      <Section>
        <Container>
          <h2 className="text-2xl md:text-3xl font-bold mb-2">8. التحذيرات الرسمية والموانع (Caution Box)</h2>
          <p className="text-sm text-ink/70 mb-6">حدود بلون الكوشين الهادئ (#8A3B2A) بعيداً عن الأحمر الفاقع المزعج.</p>

          <div className="space-y-4 max-w-3xl">
            {/* التنبيه الثابت */}
            <div className="rounded-[8px] border border-gold/40 bg-gold/5 p-4 text-sm text-ink leading-relaxed">
              <strong className="text-gold block mb-1">تنبيه هام ومسؤولية قانونية:</strong>
              الحجامة والعلاجات الطبيعية علاجات تكميلية، ولا تعوّض متابعة الطبيب أو الأدوية الموصوفة.
            </div>

            {/* إطار الموانع */}
            <div className="rounded-[8px] border border-caution bg-paper-2 p-5 text-ink leading-relaxed">
              <h4 className="text-caution font-bold text-base mb-2">موانع الحجامة (يُرجى قراءتها بدقة):</h4>
              <p className="text-sm text-ink/80">
                أمراض القلب الحادة، غسيل الكلى، فقر الدم الحاد، أدوية السيولة، الحامل والمرضع، الأطفال أقل من 12 سنة، حديثو العمليات الجراحية.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </main>
  );
}
