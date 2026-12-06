
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Image as ImageIcon, X } from "lucide-react";
import { contactLinks } from "@/config/client";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const displayProjects = [
  {
    title: "مظلات السيارات والمنازل",
    description:
      "تنفيذ مظلات سيارات ومنازل بتصاميم متنوعة وخامات عالية الجودة توفر الحماية والمظهر الأنيق.",
    images: [
      "pyramidal-car-canopies/1.webp",
      "pyramidal-car-canopies/2.webp",
      "pyramidal-car-canopies/3.webp",
      "pyramidal-car-canopies/4.webp",
    ],
    link: "/canopies-detail",
  },
  {
    title: "السواتر",
    description:
      "تركيب سواتر بمختلف الأنواع والتصاميم لتوفير الخصوصية والحماية للمنازل والمنشآت.",
    images: [
      "shutters/1.webp",
      "shutters/2.webp",
      "shutters/3.webp",
      "shutters/4.webp",
    ],
    link: "/sawnter-detail",
  },
  {
    title: "البرجولات",
    description:
      "تصميم وتنفيذ برجولات عصرية تضيف لمسة جمالية للمساحات الخارجية والحدائق.",
    images: [
      "Pergolas1/1.webp",
      "Pergolas1/2.webp",
      "Pergolas1/3.webp",
      "Pergolas1/4.webp",
    ],
    link: "/woodcladding-detail",
  },
  {
    title: "الهناجر والمستودعات",
    description:
      "تنفيذ الهناجر والمستودعات بمواصفات مناسبة للاستخدامات التجارية والصناعية.",
    images: [
      "WarehousesDetail1/1.webp",
      "WarehousesDetail1/2.webp",
      "WarehousesDetail1/3.webp",
      "WarehousesDetail1/4.webp",
    ],
    link: "/warehouses-detail",
  },
  {
    title: "الساندوتش بانل",
    description:
      "تركيب ألواح الساندوتش بانل للمباني والمستودعات مع الاهتمام بجودة التنفيذ.",
    images: [
      "sandwich-warehouses/1.webp",
      "sandwich-warehouses/2.webp",
      "sandwich-warehouses/3.webp",
      "sandwich-warehouses/4.webp",
    ],
    link: "/sandwich-panel-detail",
  },
  {
    title: "مظلات الخيزران",
    description:
      "تنفيذ مظلات الخيزران بتصاميم مميزة تناسب الجلسات والاستراحات والمساحات الخارجية.",
    images: [
      "cladding-detail/1.webp",
      "cladding-detail/2.webp",
      "cladding-detail/3.webp",
      "cladding-detail/4.webp",
    ],
    link: "/cladding-detail",
  },
  {
    title: "أعمال الحدادة والتسوير",
    description:
      "تنفيذ أعمال الحدادة والأسوار بمقاسات وتصاميم متنوعة تناسب احتياجات العملاء.",
    images: [
      "fencing/1.webp",
      "fencing/2.webp",
      "fencing/3.webp",
      "fencing/4.webp",
    ],
    link: "/fencing-detail",
  },
  {
    title: "ترميمات المنازل",
    description:
      "تنفيذ أعمال الترميم والصيانة وتحسين المظهر العام للمنازل والمنشآت.",
    images: [
      "doors1/1.webp",
      "doors1/2.webp",
      "doors1/3.webp",
      "doors1/4.webp",
    ],
    link: "/doors-detail",
  },
];

export const Projects = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#F8F5F2] py-20"
      dir="rtl"
    >
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D5A74B]/30 bg-[#D5A74B]/10 px-5 py-2 text-sm font-semibold text-[#542B35]">
            <ImageIcon size={17} />
            نماذج من أعمالنا
          </span>

          <h2 className="mb-4 text-3xl font-bold text-[#542B35] md:text-4xl">
            معرض أعمالنا
          </h2>

          <p className="leading-8 text-[#6B5B5E]">
            نستعرض لكم مجموعة من أعمالنا في تنفيذ المظلات والسواتر والبرجولات
            والهناجر وغيرها من أعمال الحدادة.
          </p>

          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-[#D5A74B]" />
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayProjects.map((project, index) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-2xl border border-[#D5A74B]/20 bg-white shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-56 overflow-hidden border-b-[3px] border-[#D5A74B] bg-[#34272A]">
                <div className="grid h-full grid-cols-2 grid-rows-2 gap-1">
                  {project.images.map((src, imageIndex) => (
                    <div
                      key={src}
                      className="relative min-h-0 overflow-hidden"
                    >
                      <img
                        src={publicImage(src)}
                        alt={`${project.title} - صورة ${imageIndex + 1}`}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full cursor-zoom-in object-cover transition-transform duration-700 group-hover:scale-105"
                        onClick={() => setSelectedImage(publicImage(src))}
                        onError={(event) => {
                          event.currentTarget.style.visibility = "hidden";
                        }}
                      />
                    </div>
                  ))}
                </div>

                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#542B35] text-sm font-bold text-white shadow-md">
                  {index + 1}
                </span>
              </div>

              <div className="p-5">
                <h3 className="mb-3 text-lg font-bold text-[#542B35] transition-colors group-hover:text-[#B88B35]">
                  {project.title}
                </h3>

                <p className="mb-5 min-h-[72px] text-sm leading-7 text-[#75666A]">
                  {project.description}
                </p>

                <Link
                  to={project.link}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#D5A74B]/40 bg-[#F8F5F2] px-4 py-3 text-sm font-bold text-[#542B35] transition-all duration-300 hover:border-[#542B35] hover:bg-[#542B35] hover:text-white"
                >
                  عرض تفاصيل الخدمة
                  <ArrowLeft size={17} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-2xl bg-[#542B35] px-6 py-10 text-center shadow-lg md:px-10">
          <h3 className="mb-3 text-2xl font-bold text-white">
            هل ترغب في تنفيذ مشروعك؟
          </h3>

          <p className="mb-7 leading-8 text-white/80">
            تواصل معنا الآن للاستفسار وطلب الخدمة، ونساعدك في اختيار الحل
            المناسب لاحتياجك.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#D5A74B] px-7 py-3 font-bold text-[#34272A] transition hover:bg-white"
            >
              تواصل واتساب
            </a>

            <a
              href={contactLinks.whatsapp2}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/40 px-7 py-3 font-bold text-white transition hover:bg-white hover:text-[#542B35]"
            >
              واتساب الرقم الثاني
            </a>
          </div>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            aria-label="إغلاق الصورة"
            className="absolute left-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
            onClick={() => setSelectedImage(null)}
          >
            <X size={25} />
          </button>

          <img
            src={selectedImage}
            alt="عرض صورة العمل"
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};
