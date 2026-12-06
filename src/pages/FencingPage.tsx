
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { contactLinks, client } from "@/config/client";
import {
  Phone,
  MessageCircle,
  CheckCircle2,
  ArrowLeft,
  Fence,
  Shield,
  Ruler,
  Building2,
} from "lucide-react";
import { useSEO } from "@/hooks/useSEO";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const fencingImages = [
  "/fencing/1.webp",
  "/fencing/2.webp",
  "/fencing/3.webp",
  "/fencing/4.webp",
];

const features = [
  "تنفيذ يناسب طبيعة الموقع",
  "خيارات متعددة من التصاميم",
  "الاهتمام بالتفاصيل أثناء التركيب",
  "تنظيم حدود الأراضي والمواقع",
];

const services = [
  {
    icon: Fence,
    title: "تسوير الأراضي",
    description:
      "تنفيذ أعمال تسوير الأراضي وتنظيم حدودها بما يتناسب مع مساحة الأرض وطبيعة الموقع.",
  },
  {
    icon: Building2,
    title: "تحويش المواقع",
    description:
      "حلول تحويش للمواقع السكنية والتجارية والمنشآت حسب الاحتياج وطبيعة الاستخدام.",
  },
  {
    icon: Shield,
    title: "أعمال الحدادة",
    description:
      "تنفيذ أعمال الحدادة المختلفة حسب الطلب، مع الاهتمام بجودة التصنيع والتركيب.",
  },
];

const FencingPage = () => {
  useSEO({
    title: "حداد وتسوير أراضي الرياض والخرج | حداد مظلات وسواتر",
    description:
      "حداد مظلات وسواتر الرياض والخرج لتنفيذ أعمال الحدادة وتسوير الأراضي وتحويش المواقع السكنية والتجارية، بجودة في التنفيذ واهتمام بالتفاصيل.",
    keywords: [
      "حداد الرياض",
      "حداد الخرج",
      "تسوير أراضي الرياض",
      "تسوير أراضي الخرج",
      "تحويش الأراضي",
      "أعمال الحدادة",
      "حداد مظلات وسواتر الرياض والخرج",
    ],
    canonical: "/fencing-detail",
    ogImage: publicImage("/fencing/1.webp"),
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
                  <Fence className="h-4 w-4" />
                  أعمال الحدادة والتسوير
                </span>

                <h1 className="mb-6 text-3xl font-black leading-tight text-white md:text-5xl lg:text-6xl">
                  حداد وتسوير الأراضي في الرياض والخرج
                  <span className="mt-3 block text-[#D5A74B]">
                    حلول تناسب احتياجات موقعك
                  </span>
                </h1>

                <p className="mb-8 max-w-2xl text-lg leading-9 text-[#F0E7E4] md:text-xl">
                  تقدم {client.companyName} خدمات أعمال الحدادة وتسوير وتحويش
                  الأراضي والمواقع السكنية والتجارية في الرياض والخرج، بحلول
                  تناسب طبيعة الموقع واحتياجاته.
                </p>

                <div className="flex flex-col gap-4 sm:flex-row">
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
                    "حلول متنوعة",
                    "تنفيذ حسب الموقع",
                    "نخدم الرياض والخرج",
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
                  src={publicImage("/fencing/1.webp")}
                  alt={`أعمال الحدادة والتسوير في الرياض والخرج - ${client.shortName}`}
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
                خدمات الحدادة والتسوير
              </span>

              <h2 className="mb-6 text-3xl font-black text-[#D5A74B] md:text-4xl">
                تسوير وتحويش الأراضي والمواقع
              </h2>

              <p className="text-lg leading-9 text-[#F0E7E4]">
                نوفر حلول التسوير والتحويش لتنظيم حدود الأراضي والمواقع
                السكنية والتجارية، مع مراعاة طبيعة الموقع والتصميم المطلوب.
                نعمل على تنفيذ الأعمال بما يتناسب مع احتياجات كل مشروع في
                الرياض والخرج.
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
                خدمات الحدادة والتسوير
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#F0E7E4]">
                نقدم حلولًا متنوعة لتسوير الأراضي وتحويش المواقع وأعمال
                الحدادة بما يناسب احتياجات العملاء وطبيعة المشاريع.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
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

        {/* Fencing Gallery */}
        <section className="bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
          <div className="container mx-auto px-4">
            <div className="mb-14 text-center">
              <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                معرض الأعمال
              </span>

              <h2 className="text-3xl font-black text-[#D5A74B] md:text-4xl">
                صور أعمال الحدادة والتسوير
              </h2>

              <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#F0E7E4]">
                نماذج من أعمال التسوير والتحويش باستخدام الصور المخصصة لهذه
                الخدمة.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {fencingImages.map((src, index) => (
                <Card
                  key={src}
                  className="group overflow-hidden rounded-2xl border border-[#80535B] bg-[#3F2B30]/95 p-3 text-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#D5A74B] hover:shadow-2xl"
                >
                  <div className="overflow-hidden rounded-xl border border-[#80535B]">
                    <img
                      src={publicImage(src)}
                      alt={`أعمال الحدادة والتسوير ${index + 1} - ${client.shortName}`}
                      loading="lazy"
                      decoding="async"
                      width={600}
                      height={450}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <div className="px-2 pb-2 pt-4 text-right">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#542B35] text-sm font-black text-[#D5A74B]">
                        {index + 1}
                      </span>
                      <p className="font-bold text-[#D5A74B]">
                        أعمال الحدادة والتسوير
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Us */}
        <section className="bg-gradient-to-b from-[#34272A] to-[#542B35] py-20">
          <div className="container mx-auto px-4">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="text-right">
                <span className="mb-4 inline-block rounded-lg border border-[#D5A74B]/40 bg-[#34272A]/50 px-5 py-2 text-sm font-bold text-[#D5A74B]">
                  لماذا تختارنا؟
                </span>

                <h2 className="mb-6 text-3xl font-black leading-relaxed text-[#D5A74B] md:text-4xl">
                  حلول تسوير تناسب احتياجات موقعك
                </h2>

                <p className="mb-8 leading-9 text-[#F0E7E4]">
                  نهتم بتقديم حلول مناسبة لأعمال التسوير والتحويش، مع مراعاة
                  طبيعة الأرض وحدود الموقع والتصميم المطلوب.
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

              <div className="group relative mx-auto w-full max-w-[540px]">
                <div className="pointer-events-none absolute inset-0 -rotate-3 scale-[1.02] rounded-2xl bg-[#D5A74B]/35 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-3 scale-[1.02] rounded-2xl bg-[#8A5360]/45 transition-transform duration-500 group-hover:rotate-0" />

                <img
                  src={publicImage("/fencing/2.webp")}
                  alt="تفاصيل أعمال الحدادة والتسوير"
                  loading="lazy"
                  width={800}
                  height={600}
                  className="relative z-10 aspect-[4/3] w-full rounded-2xl border-[3px] border-white/90 object-cover shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact Card */}
        <section className="bg-gradient-to-b from-[#542B35] to-[#34272A] py-20">
          <div className="container mx-auto px-4">
            <Card className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#80535B] bg-[#3F2B30] text-white shadow-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="bg-gradient-to-br from-[#542B35] to-[#34272A] p-8 text-right text-white md:p-10">
                  <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D5A74B]/40 bg-white/5 text-[#D5A74B]">
                    <Fence className="h-7 w-7" />
                  </div>

                  <h3 className="mb-4 text-2xl font-black text-[#D5A74B]">
                    هل تحتاج إلى تسوير أرضك؟
                  </h3>

                  <p className="leading-8 text-[#F0E7E4]">
                    تواصل معنا لمناقشة احتياجك ومعرفة الخيارات المناسبة
                    لموقعك في الرياض والخرج.
                  </p>
                </div>

                <div className="flex flex-col justify-center gap-4 p-8 md:p-10">
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#542B35] text-[#D5A74B]">
                      <Ruler className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#D5A74B]">
                        ناقش تفاصيل مشروعك
                      </h4>
                      <p className="mt-1 text-sm text-[#F0E7E4]">
                        أخبرنا عن احتياجات موقعك.
                      </p>
                    </div>
                  </div>

                  <Button
                    size="lg"
                    className="w-full gap-2 rounded-lg border border-[#D5A74B] bg-[#D5A74B] py-6 font-bold text-[#34272A] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C2953D] hover:text-[#34272A]"
                    asChild
                  >
                    <a
                      href={contactLinks.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="h-5 w-5" />
                      واتساب الرقم الأول
                      <ArrowLeft className="h-4 w-4" />
                    </a>
                  </Button>

                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full gap-2 rounded-lg border border-[#D5A74B] bg-transparent py-6 font-bold text-[#F1D69F] transition-all duration-300 hover:bg-[#D5A74B] hover:text-[#34272A]"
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

                  <div className="flex flex-col gap-3 border-t border-[#80535B] pt-4">
                    <a
                      href={contactLinks.phone}
                      className="font-bold text-[#F1D69F]"
                    >
                      <Phone className="ml-2 inline h-4 w-4" />
                      {client.phone}
                    </a>
                    <a
                      href={contactLinks.phone2}
                      className="font-bold text-[#F1D69F]"
                    >
                      <Phone className="ml-2 inline h-4 w-4" />
                      {client.phone2}
                    </a>
                  </div>
                </div>
              </div>
            </Card>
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
              تواصل معنا لتنفيذ أعمال الحدادة والتسوير
            </h2>

            <p className="mx-auto mb-8 max-w-2xl text-lg leading-9 text-[#F0E7E4]">
              لخدمات الحدادة والتسوير والتحويش في الرياض والخرج، تواصل معنا
              لمناقشة تفاصيل مشروعك وطلب عرض سعر.
            </p>

            <div className="flex flex-col justify-center gap-4 sm:flex-row">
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

export default FencingPage;
