
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const publicImage = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;

const blogPosts = [
  {
    title: "كيف تختار مظلة سيارة مناسبة لمنزلك؟",
    excerpt:
      "تعرف على أهم العوامل التي تساعدك في اختيار مظلة مناسبة، من نوع الخامة والتصميم إلى مساحة التغطية وطبيعة الموقع.",
    category: "دليل المظلات",
    image: "pyramidal-car-canopies/1.webp",
    link: "/canopies-detail",
  },
  {
    title: "كيف تختار الساتر المناسب لمنزلك؟",
    excerpt:
      "تعرف على أهم النقاط التي يجب مراعاتها عند اختيار السواتر، مثل الخصوصية والتصميم والخامات ومدى ملاءمتها للموقع.",
    category: "دليل السواتر",
    image: "shutters/1.webp",
    link: "/sawnter-detail",
  },
  {
    title: "كيف تحافظ على المظلات والسواتر؟",
    excerpt:
      "العناية الدورية والتنظيف المناسب وفحص التثبيت من الخطوات المهمة للمحافظة على المظلات والسواتر بحالة جيدة.",
    category: "نصائح للعناية",
    image: "pyramidal-car-canopies/2.webp",
    link: "/canopies-detail",
  },
];

export const Blog = () => {
  return (
    <section
      id="blog"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/15 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            <BookOpen size={16} strokeWidth={1.85} />
            المعرفة والنصائح
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            مقالات ونصائح تهمك
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-9 text-[#F8F5F2] sm:text-lg">
            نصائح ومعلومات تساعدك على اختيار المظلات والسواتر
            المناسبة والتعرف على طرق العناية بها.
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-20 rounded-full bg-[#D5A74B]" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.title}
              className="group relative flex flex-col"
            >
              <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />
              <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#D5A74B]/10 transition-transform duration-500 group-hover:rotate-0" />

              <Link
                to={post.link}
                className="relative z-10 flex h-full flex-col overflow-hidden rounded-2xl border-[3px] border-[#D5A74B]/70 bg-[#34272A] shadow-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D5A74B]"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={publicImage(post.image)}
                    alt={post.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#34272A]/95 via-[#34272A]/25 to-transparent" />

                  <span className="absolute right-4 top-4 rounded-lg border border-[#D5A74B]/50 bg-[#542B35]/90 px-3.5 py-1.5 text-xs font-bold text-[#D5A74B]">
                    {post.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 text-right">
                  <h3 className="mb-3 text-xl font-extrabold leading-8 text-white transition-colors duration-300 group-hover:text-[#D5A74B]">
                    {post.title}
                  </h3>

                  <p className="mb-6 flex-1 text-sm leading-8 text-[#F8F5F2]/90">
                    {post.excerpt}
                  </p>

                  <span className="inline-flex items-center gap-2 self-start text-sm font-extrabold text-[#D5A74B] transition-all duration-300 group-hover:gap-4">
                    اكتشف المزيد
                    <ArrowLeft size={17} />
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
