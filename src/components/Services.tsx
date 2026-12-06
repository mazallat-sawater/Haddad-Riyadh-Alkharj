
import {
  Home,
  Shield,
  Building,
  Layers,
  ArrowLeft,
  CheckCircle2,
  Umbrella,
  Hammer,
  Fence,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useServices } from "@/hooks/useContent";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const iconMap: Record<string, LucideIcon> = {
  Home,
  Shield,
  Building,
  Layers,
  Umbrella,
  Hammer,
  Fence,
};

// الخدمات الأساسية للموقع
export const fallbackServices = [
  {
    title: "مظلات السيارات والمنازل",
    description:
      "تنفيذ مظلات السيارات والمنازل والمساحات الخارجية بتصاميم متنوعة توفر الحماية من أشعة الشمس والعوامل الجوية في الرياض والخرج.",
    images: [
      "/pyramidal-car-canopies/1.webp",
      "/pyramidal-car-canopies/2.webp",
      "/pyramidal-car-canopies/3.webp",
      "/pyramidal-car-canopies/4.webp",
    ],
    link: "/canopies-detail",
    icon: "Home",
    points: ["مظلات سيارات ومنازل", "تصاميم متنوعة", "جودة ومتانة"],
  },
  {
    title: "السواتر",
    description:
      "تصميم وتنفيذ السواتر للمنازل والفلل والمنشآت، بما يوفر الخصوصية والحماية مع خيارات متعددة تناسب احتياجات الموقع.",
    images: [
      "/shutters/1.webp",
      "/shutters/2.webp",
      "/shutters/3.webp",
      "/shutters/4.webp",
    ],
    link: "/sawnter-detail",
    icon: "Shield",
    points: ["خصوصية وحماية", "أنواع وتصاميم متعددة", "تنفيذ متقن"],
  },
  {
    title: "البرجولات",
    description:
      "تنفيذ البرجولات الخارجية للحدائق والأحواش والجلسات، بتصاميم أنيقة تضيف لمسة جمالية وتوفر الظل للمساحات المفتوحة.",
    images: [
      "/Pergolas1/1.webp",
      "/Pergolas1/2.webp",
      "/Pergolas1/3.webp",
      "/Pergolas1/4.webp",
    ],
    link: "/woodcladding-detail",
    icon: "Building",
    points: ["تصاميم عصرية", "مناسبة للحدائق", "تنفيذ حسب الطلب"],
  },
  {
    title: "الهناجر والمستودعات",
    description:
      "تنفيذ الهناجر والمستودعات والهياكل الحديدية للمشاريع والمنشآت، بمقاسات وتصاميم تناسب طبيعة الاستخدام.",
    images: [
      "/WarehousesDetail1/1.webp",
      "/WarehousesDetail1/2.webp",
      "/WarehousesDetail1/3.webp",
      "/WarehousesDetail1/4.webp",
    ],
    link: "/warehouses-detail",
    icon: "Building",
    points: ["هياكل حديدية", "مساحات متنوعة", "مستودعات ومنشآت"],
  },
  {
    title: "الساندوتش بانل",
    description:
      "تركيب ألواح الساندوتش بانل للمستودعات والمباني والمنشآت، مع توفير حلول عملية للتغطية والعزل.",
    images: [
      "/sandwich-warehouses/1.webp",
      "/sandwich-warehouses/2.webp",
      "/sandwich-warehouses/3.webp",
      "/sandwich-warehouses/4.webp",
    ],
    link: "/sandwich-panel-detail",
    icon: "Layers",
    points: ["عزل حراري", "تغطية للمباني", "تركيب حسب الطلب"],
  },
  {
    title: "مظلات الخيزران",
    description:
      "تنفيذ مظلات الخيزران للمنازل والاستراحات والجلسات الخارجية، بتصاميم طبيعية تضيف طابعاً جمالياً للمكان.",
    images: [
      "/cladding-detail/1.webp",
      "/cladding-detail/2.webp",
      "/cladding-detail/3.webp",
      "/cladding-detail/4.webp",
    ],
    link: "/cladding-detail",
    icon: "Umbrella",
    points: ["مظهر طبيعي مميز", "مناسبة للجلسات", "تنفيذ حسب المساحة"],
  },
  {
    title: "أعمال الحدادة والتسوير",
    description:
      "تنفيذ أعمال الحدادة المختلفة والأسوار الحديدية وتسوير الأراضي والمنشآت، وفق المقاسات والتصاميم المطلوبة.",
    images: [
      "/fencing/1.webp",
      "/fencing/2.webp",
      "/fencing/3.webp",
      "/fencing/4.webp",
    ],
    link: "/fencing-detail",
    icon: "Fence",
    points: ["أعمال حديد متنوعة", "أسوار وتسوير", "تصنيع حسب الطلب"],
  },
  {
    title: "ترميمات المنازل",
    description:
      "تنفيذ أعمال ترميم وصيانة المنازل ومعالجة احتياجات المباني، مع الاهتمام بجودة العمل والتفاصيل.",
    images: [
      "/doors1/1.webp",
      "/doors1/2.webp",
      "/doors1/3.webp",
      "/doors1/4.webp",
    ],
    link: "/doors-detail",
    icon: "Hammer",
    points: ["أعمال ترميم وصيانة", "حلول حسب حالة المبنى", "اهتمام بالتفاصيل"],
  },
];

export const Services = () => {
  const { services = [] } = useServices();

  const displayServices = fallbackServices.map((fallback) => {
    const savedService = services.find(
      (service) => service.title?.trim() === fallback.title
    );

    return {
      ...fallback,
      description:
        savedService?.description?.trim() || fallback.description,
    };
  });

  return (
    <section
      id="services"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#D5A74B]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#542B35]/60 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            <span className="h-2 w-2 rounded-full bg-[#D5A74B]" />
            خدماتنا
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            خدماتنا المتنوعة
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-9 text-[#F8F5F2] sm:text-lg">
            نقدم خدمات المظلات والسواتر والبرجولات والهناجر
            وأعمال الحدادة وترميمات المنازل في الرياض والخرج،
            مع الاهتمام بجودة التنفيذ والتفاصيل.
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {displayServices.map((service, index) => {
            const Icon = iconMap[service.icon] || Layers;

            return (
              <article
                key={service.title}
                className="group relative flex flex-col"
              >
                <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/15 transition-transform duration-500 group-hover:rotate-0" />

                <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#34272A]/70 transition-transform duration-500 group-hover:rotate-0" />

                <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border border-[#6B454B] bg-[#542B35]/95 shadow-xl transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#D5A74B]">
                  <div className="relative h-56 overflow-hidden border-b-[3px] border-[#D5A74B] bg-[#34272A]">
                    <div className="grid h-full grid-cols-2 grid-rows-2 gap-1">
                      {service.images.map((src, imageIndex) => (
                        <div
                          key={src}
                          className="relative min-h-0 overflow-hidden"
                        >
                          <img
                            src={publicImage(src)}
                            alt={`${service.title} - صورة ${imageIndex + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            onError={(event) => {
                              event.currentTarget.style.visibility = "hidden";
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#34272A]/75 via-transparent to-[#34272A]/10" />

                    <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full border border-[#D5A74B]/50 bg-[#542B35]/95 text-[#D5A74B] shadow-md">
                      <Icon size={20} strokeWidth={1.85} />
                    </div>

                    <div className="absolute left-3 top-3 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/90 px-3 py-1 text-xs font-bold text-[#D5A74B]">
                      {String(index + 1).padStart(2, "0")}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6 text-right">
                    <h3 className="mb-3 text-xl font-extrabold text-[#D5A74B]">
                      {service.title}
                    </h3>

                    <p className="mb-5 flex-1 text-sm leading-8 text-[#F8F5F2]">
                      {service.description}
                    </p>

                    <ul className="mb-6 space-y-2 border-t border-[#6B454B] pt-4">
                      {service.points.map((point, pointIndex) => (
                        <li
                          key={pointIndex}
                          className="flex items-center gap-2 text-xs font-semibold text-[#F8F5F2]"
                        >
                          <CheckCircle2
                            size={15}
                            strokeWidth={1.85}
                            className="shrink-0 text-[#D5A74B]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={service.link}
                      className="mt-auto flex items-center justify-between rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-4 py-3 text-sm font-bold text-[#34272A] transition-all duration-200 hover:bg-[#C2953D]"
                    >
                      <span>تفاصيل الخدمة</span>
                      <ArrowLeft
                        size={18}
                        strokeWidth={2}
                        className="text-[#34272A] transition-transform duration-200 group-hover:-translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
