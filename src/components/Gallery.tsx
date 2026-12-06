
import { useEffect, useState } from "react";
import { X, Images, ArrowLeft, Pause, Play } from "lucide-react";
import { contactLinks } from "@/config/client";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const portfolioItems = [
  {
    title: "مظلات السيارات والمنازل",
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
    images: [
      "doors1/1.webp",
      "doors1/2.webp",
      "doors1/3.webp",
      "doors1/4.webp",
    ],
    link: "/doors-detail",
  },
];

export const Gallery = () => {
  const [activeImage, setActiveImage] = useState<{
    src: string;
    title: string;
  } | null>(null);

  const [currentImages, setCurrentImages] = useState<number[]>(
    portfolioItems.map(() => 0)
  );

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || activeImage) return;

    const timer = window.setInterval(() => {
      setCurrentImages((previous) =>
        previous.map((index, serviceIndex) => {
          const images = portfolioItems[serviceIndex].images;
          return (index + 1) % images.length;
        })
      );
    }, 3500);

    return () => window.clearInterval(timer);
  }, [paused, activeImage]);

  return (
    <section
      id="portfolio"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            <Images size={17} />
            معرض أعمالنا
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            أعمال ننفذها بعناية واهتمام
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-9 text-[#F8F5F2] sm:text-lg">
            شاهد نماذج من أعمالنا في تنفيذ مظلات السيارات والمنازل،
            والسواتر والبرجولات والهناجر وأعمال الحدادة،
            لخدمة عملائنا في الرياض والخرج.
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-24 rounded-full bg-[#D5A74B]" />

          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/60 bg-[#34272A] px-5 py-2.5 text-sm font-bold text-[#D5A74B] transition-all hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
            {paused ? "تشغيل حركة الصور" : "إيقاف حركة الصور"}
          </button>
        </div>

        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 xl:grid-cols-3">
          {portfolioItems.map((item, index) => {
            const imageIndex = currentImages[index];
            const currentImage = item.images[imageIndex];

            return (
              <article key={item.title} className="group relative">
                <div className="absolute -inset-1 rotate-2 rounded-2xl bg-gradient-to-br from-[#D5A74B] via-[#8A5360] to-[#D5A74B] opacity-70 transition-transform duration-500 group-hover:rotate-0" />

                <div className="relative overflow-hidden rounded-2xl border-2 border-[#D5A74B] bg-[#34272A] p-2 shadow-2xl">
                  <div className="mb-2 flex items-center justify-between px-2 py-2">
                    <span className="text-sm font-extrabold text-[#D5A74B]">
                      {item.title}
                    </span>

                    <span className="rounded-md border border-[#D5A74B]/40 bg-[#542B35] px-3 py-1 text-[11px] font-bold text-[#F8F5F2]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setActiveImage({
                        src: currentImage,
                        title: item.title,
                      })
                    }
                    className="relative block h-64 w-full overflow-hidden rounded-xl border border-[#D5A74B]/60 bg-[#34272A] text-right sm:h-72"
                    aria-label={`تكبير صور ${item.title}`}
                  >
                    {item.images.map((image, imageIndex) => (
                      <img
                        key={image}
                        src={publicImage(image)}
                        alt={`${item.title} - صورة ${imageIndex + 1}`}
                        loading={imageIndex === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out"
                        style={{
                          opacity: imageIndex === currentImages[index] ? 1 : 0,
                          transform:
                            imageIndex === currentImages[index]
                              ? "scale(1)"
                              : "scale(1.07)",
                        }}
                      />
                    ))}

                    <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/80 via-transparent to-[#34272A]/10" />

                    <div className="absolute bottom-4 right-4 left-4 flex items-center justify-between">
                      <span className="text-sm font-bold text-white">
                        {item.title}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D5A74B] bg-[#D5A74B] text-[#34272A] shadow-lg transition-transform duration-300 group-hover:scale-110">
                        <Images size={19} />
                      </span>
                    </div>

                    <div className="absolute top-4 left-4 flex gap-1.5">
                      {item.images.map((_, dotIndex) => (
                        <span
                          key={dotIndex}
                          className={`h-1.5 rounded-full transition-all duration-500 ${
                            currentImages[index] === dotIndex
                              ? "w-7 bg-[#D5A74B]"
                              : "w-2 bg-white/70"
                          }`}
                        />
                      ))}
                    </div>
                  </button>

                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
                    <span className="text-xs font-semibold text-[#F8F5F2]/75">
                      تتغير الصور تلقائيًا
                    </span>

                    <a
                      href={item.link}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#D5A74B] transition-colors hover:text-white"
                    >
                      تفاصيل الخدمة
                      <ArrowLeft size={17} />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <a
            href={contactLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#D5A74B] px-8 py-4 font-bold text-[#34272A] transition-all hover:-translate-y-1 hover:bg-white"
          >
            اطلب تنفيذ مشروعك
          </a>

          <a
            href={contactLinks.whatsapp2}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border-2 border-[#D5A74B] px-8 py-4 font-bold text-[#D5A74B] transition-all hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            تواصل عبر الرقم الآخر
          </a>
        </div>
      </div>

      {activeImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#34272A]/95 p-4 backdrop-blur-md"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`صورة ${activeImage.title}`}
        >
          <button
            type="button"
            onClick={() => setActiveImage(null)}
            aria-label="إغلاق الصورة"
            className="absolute right-5 top-5 z-20 flex h-12 w-12 items-center justify-center rounded-xl border border-[#D5A74B] bg-[#542B35] text-[#D5A74B] transition-colors hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            <X size={24} />
          </button>

          <div
            className="max-h-[90vh] max-w-5xl rounded-2xl border-2 border-[#D5A74B] bg-[#542B35] p-2 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={publicImage(activeImage.src)}
              alt={activeImage.title}
              className="max-h-[78vh] max-w-full rounded-xl object-contain"
            />

            <h3 className="py-3 text-center text-lg font-bold text-[#D5A74B]">
              {activeImage.title}
            </h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
