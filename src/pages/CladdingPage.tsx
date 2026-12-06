
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { contactLinks, client } from "@/config/client";
import {
  Phone,
  MessageCircle,
  Home,
  CheckCircle2,
  Award,
  Palette,
  Building2,
  Trees,
  Sun,
  Umbrella,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const bambooImages = [
  {
    title: "مظلات خيزران للمنازل",
    description:
      "تنفيذ مظلات الخيزران للمنازل والمساحات الخارجية بتصاميم تضيف لمسة طبيعية وجمالية.",
    image: "/cladding-detail/1.webp",
  },
  {
    title: "مظلات خيزران للحدائق",
    description:
      "تجهيز جلسات الحدائق والمسطحات الخارجية بمظلات خيزران تناسب طبيعة المكان.",
    image: "/cladding-detail/2.webp",
  },
  {
    title: "مظلات خيزران للأحواش",
    description:
      "تنفيذ مظلات خيزران للأحواش والأفنية لتوفير الظل وإضفاء مظهر مميز.",
    image: "/cladding-detail/3.webp",
  },
  {
    title: "تصاميم مظلات خيزران متنوعة",
    description:
      "تنفيذ أشكال متنوعة من مظلات الخيزران بما يتناسب مع مساحة الموقع والتصميم المطلوب.",
    image: "/cladding-detail/4.webp",
  },
];

const services = [
  {
    title: "مظلات خيزران للمنازل",
    description:
      "تنفيذ مظلات خيزران للمنازل والأحواش والمساحات الخارجية.",
    icon: Home,
  },
  {
    title: "مظلات خيزران للحدائق",
    description:
      "تجهيز جلسات الحدائق والممرات بمظلات توفر الظل والمظهر الطبيعي.",
    icon: Trees,
  },
  {
    title: "تصاميم وأشكال متنوعة",
    description:
      "اختيار وتنفيذ تصاميم متنوعة تناسب مساحة المكان وطبيعة الاستخدام.",
    icon: Palette,
  },
  {
    title: "مظلات للجلسات الخارجية",
    description:
      "تنفيذ مظلات خيزران للجلسات والاستراحات والمساحات المفتوحة.",
    icon: Umbrella,
  },
  {
    title: "تظليل المساحات الخارجية",
    description:
      "حلول تظليل تساعد على الاستفادة من الأحواش والمناطق الخارجية.",
    icon: Sun,
  },
  {
    title: "تنفيذ حسب المقاسات",
    description:
      "تنفيذ المظلات بما يتناسب مع أبعاد الموقع واحتياجات العميل.",
    icon: Building2,
  },
];

const features = [
  "تصاميم تناسب المنازل والحدائق والاستراحات.",
  "الاهتمام بتناسق المظلة مع شكل المكان.",
  "تنفيذ الأعمال وفق المقاسات المطلوبة.",
  "تنوع الخيارات بما يناسب طبيعة المساحة.",
  "الاهتمام بتفاصيل التركيب والتشطيب.",
];

const faqs = [
  {
    question: "هل تنفذون مظلات خيزران للمنازل؟",
    answer:
      "نعم، نوفر تنفيذ مظلات الخيزران للمنازل والأحواش والجلسات والمساحات الخارجية في الرياض والخرج.",
  },
  {
    question: "هل يمكن تنفيذ مظلات الخيزران للحدائق والاستراحات؟",
    answer:
      "نعم، يمكن تنفيذ مظلات خيزران للحدائق والاستراحات والجلسات الخارجية حسب مساحة الموقع والتصميم المطلوب.",
  },
  {
    question: "هل تتوفر تصاميم ومقاسات مختلفة؟",
    answer:
      "نعم، يمكن اختيار التصميم والمقاس المناسبين حسب طبيعة المكان واحتياجات العميل.",
  },
  {
    question: "هل تقدمون خدماتكم في الرياض والخرج؟",
    answer:
      "نعم، نخدم الرياض والخرج، ويمكن التواصل معنا لمناقشة تفاصيل العمل في موقعك.",
  },
];

const BambooCanopiesPage = () => {
  useSEO({
    title: "مظلات خيزران الرياض والخرج | حداد مظلات وسواتر",
    description:
      "تنفيذ مظلات خيزران في الرياض والخرج للمنازل والحدائق والأحواش والاستراحات والجلسات الخارجية، بتصاميم متنوعة ومقاسات تناسب احتياجك.",
    keywords: [
      "مظلات خيزران الرياض",
      "مظلات خيزران الخرج",
      "تركيب مظلات خيزران",
      "مظلات خيزران للمنازل",
      "مظلات خيزران للحدائق",
      "مظلات خيزران للأحواش",
      "مظلات خيزران للاستراحات",
      "مقاول مظلات خيزران",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    canonical: "/cladding-detail",
    ogImage: publicImage("/cladding-detail/1.webp"),
  });

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-gradient-to-b from-[#542B35] to-[#34272A] text-white"
    >
      <Header />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] pb-24 pt-32">
          <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

          <div className="container relative z-10 mx-auto px-4">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="text-right lg:col-span-6">
                <span className="mb-5 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                  <Award className="h-4 w-4" />
                  مظلات الخيزران في الرياض والخرج
                </span>

                <h1 className="mb-6 text-3xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
                  مظلات خيزران الرياض والخرج
                  <span className="mt-3 block text-[#D5A74B]">
                    لمسة طبيعية ومساحات أكثر جمالًا
                  </span>
                </h1>

                <p className="mb-8 max-w-2xl text-lg leading-9 text-[#F0E7E4] md:text-xl">
                  نوفر أعمال تنفيذ وتركيب مظلات الخيزران للمنازل والحدائق
                  والأحواش والاستراحات في الرياض والخرج، بتصاميم متنوعة تناسب
                  المساحات الخارجية وتضيف إليها طابعًا مميزًا.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                  <Button
                    size="lg"
                    className="gap-3 rounded-lg border border-[#D5A74B] bg-[#D5A74B] px-7 py-6 text-base font-bold text-[#34272A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#C2953D] hover:text-[#34272A]"
                    asChild
                  >
                    <a
                      href={contactLinks.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      واتساب الرقم الأول
                    </a>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="gap-3 rounded-lg border border-[#D5A74B] bg-transparent px-7 py-6 text-base font-bold text-[#F1D69F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
                    asChild
                  >
                    <a
                      href={contactLinks.whatsapp2}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      واتساب الرقم الثاني
                    </a>
                  </Button>
                </div>

                <div className="mt-5 flex flex-wrap gap-4">
                  <a
                    href={contactLinks.phone}
                    className="text-sm font-bold text-[#F1D69F] underline underline-offset-4"
                  >
                    <Phone className="ml-1 inline h-4 w-4" />
                    اتصال: {client.phone}
                  </a>
                  <a
                    href={contactLinks.phone2}
                    className="text-sm font-bold text-[#F1D69F] underline underline-offset-4"
                  >
                    <Phone className="ml-1 inline h-4 w-4" />
                    اتصال: {client.phone2}
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap gap-6 border-t border-white/15 pt-7">
                  {[
                    "تصاميم متنوعة",
                    "تنفيذ حسب المقاسات",
                    "خدمة في الرياض والخرج",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm text-[#F0E7E4]"
                    >
                      <CheckCircle2 className="h-5 w-5 text-[#D5A74B]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <div className="group relative mx-auto w-full max-w-[600px] lg:col-span-6">
                <div className="pointer-events-none absolute inset-0 -rotate-3 scale-[1.02] rounded-2xl bg-[#D5A74B]/35 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-3 scale-[1.02] rounded-2xl bg-[#8A5360]/45 transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("/cladding-detail/1.webp")}
                  alt="مظلات خيزران للمنازل في الرياض والخرج"
                  width={900}
                  height={675}
                  fetchPriority="high"
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-white/90 object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Introduction */}
        <section className="bg-gradient-to-b from-[#542B35] to-[#34272A] py-16">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl text-center">
              <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                أعمال مظلات الخيزران
              </span>

              <h2 className="mb-6 text-3xl font-black text-[#D5A74B] md:text-4xl">
                تنفيذ مظلات خيزران بالرياض والخرج
              </h2>

              <p className="text-lg leading-9 text-[#F0E7E4]">
                تضيف مظلات الخيزران طابعًا طبيعيًا مميزًا للمساحات الخارجية،
                وتناسب المنازل والحدائق والأحواش والاستراحات. نوفر تنفيذ
                مظلات الخيزران بما يتناسب مع مساحة الموقع والتصميم المطلوب
                في الرياض والخرج.
              </p>

              <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#D5A74B]" />
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-gradient-to-b from-[#34272A] to-[#542B35] py-20">
          <div className="container mx-auto px-4">
            <div className="mb-14 text-center">
              <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                خدماتنا
              </span>

              <h2 className="text-3xl font-black text-[#D5A74B] md:text-4xl">
                خدمات تنفيذ مظلات الخيزران
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#F0E7E4]">
                حلول متنوعة لتظليل المساحات الخارجية وإضافة لمسة جمالية للمكان.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => {
                const Icon = service.icon;

                return (
                  <Card
                    key={index}
                    className="group h-full overflow-hidden rounded-2xl border border-[#80535B] bg-[#3F2B30]/95 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#D5A74B] hover:shadow-2xl"
                  >
                    <div className="p-8 text-right">
                      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#D5A74B]/40 bg-[#542B35] text-[#D5A74B] transition-all duration-300 group-hover:bg-[#D5A74B] group-hover:text-[#34272A]">
                        <Icon className="h-8 w-8" strokeWidth={1.8} />
                      </div>

                      <h3 className="mb-3 text-xl font-bold text-[#D5A74B]">
                        {service.title}
                      </h3>

                      <p className="leading-8 text-[#F0E7E4]">
                        {service.description}
                      </p>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section className="bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
          <div className="container mx-auto px-4">
            <div className="mb-14 text-center">
              <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                معرض الأعمال
              </span>

              <h2 className="text-3xl font-black text-[#D5A74B] md:text-4xl">
                صور أعمال مظلات الخيزران
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#F0E7E4]">
                نماذج من تصاميم مظلات الخيزران للمنازل والحدائق والمساحات الخارجية.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {bambooImages.map((item, index) => (
                <Card
                  key={item.image}
                  className="group h-full overflow-hidden rounded-2xl border border-[#80535B] bg-[#3F2B30]/95 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#D5A74B] hover:shadow-2xl"
                >
                  <div className="overflow-hidden p-3">
                    <div className="overflow-hidden rounded-xl border border-[#80535B]">
                      <img
                        src={publicImage(item.image)}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        width={600}
                        height={450}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="px-5 pb-6 pt-2 text-right">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#542B35] text-sm font-black text-[#D5A74B]">
                        {index + 1}
                      </span>
                      <h3 className="text-lg font-bold text-[#D5A74B]">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-7 text-[#F0E7E4]">
                      {item.description}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="bg-gradient-to-b from-[#34272A] to-[#542B35] py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="text-right lg:col-span-6">
                <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                  ما نهتم به في التنفيذ
                </span>

                <h2 className="mb-6 text-3xl font-black leading-relaxed text-[#D5A74B] md:text-4xl">
                  مظلات خيزران بتصاميم تناسب مساحتك
                </h2>

                <p className="mb-8 leading-9 text-[#F0E7E4]">
                  نحرص على مراعاة مساحة الموقع وطبيعة الاستخدام والتصميم
                  المطلوب عند تنفيذ مظلات الخيزران، للوصول إلى نتيجة تتناسب
                  مع المكان وتلبي احتياجات العميل.
                </p>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-[#80535B] bg-[#3F2B30]/95 p-4 transition-all duration-300 hover:border-[#D5A74B] hover:shadow-lg"
                    >
                      <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#D5A74B]" />
                      <span className="text-sm font-medium leading-7 text-[#F0E7E4]">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="group relative mx-auto w-full max-w-[600px] lg:col-span-6">
                <div className="pointer-events-none absolute inset-0 -rotate-3 scale-[1.02] rounded-2xl bg-[#D5A74B]/35 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-3 scale-[1.02] rounded-2xl bg-[#8A5360]/45 transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("/cladding-detail/2.webp")}
                  alt="تصميم مظلات خيزران للمساحات الخارجية"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-white/90 object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="mb-12 text-center">
              <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                الأسئلة الشائعة
              </span>

              <h2 className="text-3xl font-black text-[#D5A74B] md:text-4xl">
                أسئلة عن مظلات الخيزران
              </h2>
            </div>

            <div className="space-y-5">
              {faqs.map((faq, index) => (
                <Card
                  key={index}
                  className="rounded-2xl border border-[#80535B] bg-[#3F2B30]/95 text-white shadow-lg transition-all duration-300 hover:border-[#D5A74B] hover:shadow-xl"
                >
                  <div className="p-6 text-right">
                    <div className="mb-3 flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#542B35] text-[#D5A74B]">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>

                      <h3 className="pt-1 text-lg font-bold text-[#D5A74B]">
                        {faq.question}
                      </h3>
                    </div>

                    <p className="pr-12 leading-8 text-[#F0E7E4]">
                      {faq.answer}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
          <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

          <div className="container relative z-10 mx-auto px-4 text-center">
            <span className="mb-5 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
              {client.companyName}
            </span>

            <h2 className="mb-5 text-3xl font-black text-[#D5A74B] md:text-4xl">
              تبحث عن تنفيذ مظلات خيزران في الرياض والخرج؟
            </h2>

            <p className="mx-auto mb-8 max-w-2xl text-lg leading-9 text-[#F0E7E4]">
              تواصل معنا لمناقشة تفاصيل مشروعك ومعرفة التصاميم والمقاسات
              المناسبة لتنفيذ مظلات الخيزران في الرياض والخرج.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
              <Button
                size="lg"
                className="gap-3 rounded-lg border border-[#D5A74B] bg-[#D5A74B] px-8 py-6 font-bold text-[#34272A] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#C2953D] hover:text-[#34272A]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  واتساب الرقم الأول
                </a>
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="gap-3 rounded-lg border border-[#D5A74B] bg-transparent px-8 py-6 font-bold text-[#F1D69F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
                asChild
              >
                <a
                  href={contactLinks.whatsapp2}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  واتساب الرقم الثاني
                </a>
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <a
                href={contactLinks.phone}
                className="font-bold text-[#F1D69F] underline underline-offset-4"
              >
                اتصال: {client.phone}
              </a>
              <a
                href={contactLinks.phone2}
                className="font-bold text-[#F1D69F] underline underline-offset-4"
              >
                اتصال: {client.phone2}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BambooCanopiesPage;
