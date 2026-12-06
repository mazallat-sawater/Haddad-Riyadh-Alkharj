
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Mail,
  ArrowLeft,
  Music2,
  Ghost,
} from "lucide-react";

import { contactLinks, client } from "@/config/client";
import { useContent } from "@/hooks/useContent";

const socialLinks = {
  tiktok: "https://www.tiktok.com/@user80071351865038",
  snapchat: "https://www.snapchat.com/add/hdd_mzltswtr26",
  map: "https://maps.app.goo.gl/Pr1GMnciWswj89Rn6",
};

export const Contact = () => {
  const { value: contactTitle } = useContent("contact_title");
  const { value: contactDescription } = useContent("contact_description");
  const { value: contactAddress } = useContent("contact_address");
  const { value: contactPhone } = useContent("contact_phone");
  const { value: contactEmail } = useContent("contact_email");

  const phone = contactPhone || client.phone;
  const phoneLink = `tel:${phone.replace(/\s/g, "")}`;

  const contactItems = [
    {
      icon: Phone,
      title: "اتصل بنا",
      value: phone,
      href: phoneLink,
      action: "إجراء اتصال",
    },
    {
      icon: Phone,
      title: "رقم التواصل الآخر",
      value: client.phone2,
      href: contactLinks.phone2,
      action: "إجراء اتصال",
    },
    {
      icon: MessageCircle,
      title: "واتساب",
      value: client.phone,
      href: contactLinks.whatsapp,
      action: "ابدأ المحادثة",
    },
    {
      icon: MessageCircle,
      title: "واتساب - الرقم الآخر",
      value: client.phone2,
      href: contactLinks.whatsapp2,
      action: "ابدأ المحادثة",
    },
    {
      icon: MapPin,
      title: "موقع خدماتنا",
      value: contactAddress || client.city,
      href: socialLinks.map,
      action: "عرض الموقع على الخريطة",
    },
    {
      icon: Clock,
      title: "أوقات التواصل",
      value: "تواصل معنا للاستفسار عن المواعيد وتفاصيل العمل.",
      href: null,
      action: null,
    },
  ];

  return (
    <section
      id="contact"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-[#542B35] to-[#34272A] py-20 text-white md:py-28"
    >
      <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/60 px-5 py-2 text-sm font-bold text-[#D5A74B]">
            <MessageCircle size={16} strokeWidth={1.85} />
            تواصل معنا
          </span>

          <h2 className="mb-5 text-3xl font-black leading-relaxed text-[#D5A74B] sm:text-4xl md:text-5xl">
            {contactTitle || "يسعدنا تواصلك معنا"}
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-9 text-[#F0E7E4] sm:text-lg">
            {contactDescription ||
              "للاستفسار عن خدمات المظلات والسواتر والبرجولات والهناجر وأعمال الحدادة وترميمات المنازل، تواصل معنا وسنسعد بخدمتك في الرياض والخرج."}
          </p>

          <div className="mx-auto mt-6 h-[1.5px] w-20 rounded-full bg-[#D5A74B]" />
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="group relative flex flex-col">
                <div className="pointer-events-none absolute inset-0 -rotate-2 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
                <div className="pointer-events-none absolute inset-0 rotate-2 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />

                <article className="relative z-10 flex min-h-[235px] flex-1 flex-col rounded-2xl border border-[#80535B]/50 bg-[#34272A]/95 p-6 text-right shadow-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#D5A74B]">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#D5A74B]/35 bg-[#542B35] text-[#D5A74B] transition-colors group-hover:border-[#D5A74B]">
                    <Icon size={24} strokeWidth={1.85} />
                  </div>

                  <h3 className="mb-3 text-lg font-extrabold text-[#D5A74B]">
                    {item.title}
                  </h3>

                  <p className="mb-5 flex-1 text-sm leading-7 text-[#F0E7E4]">
                    {item.value}
                  </p>

                  {item.href && item.action && (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        item.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#D5A74B] transition-colors hover:text-white"
                    >
                      {item.action}
                      <ArrowLeft size={16} strokeWidth={2} />
                    </a>
                  )}
                </article>
              </div>
            );
          })}
        </div>

        {contactEmail && (
          <div className="mt-8 flex justify-center">
            <a
              href={`mailto:${contactEmail}`}
              className="inline-flex items-center gap-2 rounded-lg border border-[#80535B] bg-[#34272A]/80 px-4 py-2 text-sm font-semibold text-[#F0E7E4] transition-colors hover:border-[#D5A74B] hover:text-[#D5A74B]"
            >
              <Mail size={17} strokeWidth={1.85} className="text-[#D5A74B]" />
              {contactEmail}
            </a>
          </div>
        )}

        {/* روابط التواصل الاجتماعي والخريطة */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={socialLinks.tiktok}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-6 py-3 font-bold text-[#D5A74B] transition-all hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            <Music2 size={20} />
            تابعنا على تيك توك
          </a>

          <a
            href={socialLinks.snapchat}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-6 py-3 font-bold text-[#D5A74B] transition-all hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            <Ghost size={20} />
            تابعنا على سناب شات
          </a>

          <a
            href={socialLinks.map}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D5A74B]/50 bg-[#34272A]/80 px-6 py-3 font-bold text-[#D5A74B] transition-all hover:-translate-y-1 hover:bg-[#D5A74B] hover:text-[#34272A]"
          >
            <MapPin size={20} />
            موقعنا على خرائط Google
          </a>
        </div>

        {/* دعوة للتواصل */}
        <div className="group relative mt-14">
          <div className="pointer-events-none absolute inset-0 -rotate-1 rounded-2xl bg-[#D5A74B]/20 transition-transform duration-500 group-hover:rotate-0" />
          <div className="pointer-events-none absolute inset-0 rotate-1 rounded-2xl bg-[#8A5360]/35 transition-transform duration-500 group-hover:rotate-0" />

          <div className="relative z-10 rounded-2xl border border-[#D5A74B]/30 bg-[#542B35] px-6 py-8 text-center shadow-xl sm:px-10">
            <h3 className="mb-3 text-xl font-extrabold text-[#D5A74B] sm:text-2xl">
              {client.companyName}
            </h3>

            <p className="mb-6 text-sm leading-8 text-[#F0E7E4] sm:text-base">
              نخدم {client.city}، ويسعدنا استقبال استفساراتكم وطلبات عروض الأسعار.
            </p>

            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-[#D5A74B] px-7 py-4 font-extrabold text-[#34272A] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E2BD72]"
              >
                <MessageCircle size={20} strokeWidth={2} />
                واتساب {client.phone}
              </a>

              <a
                href={contactLinks.whatsapp2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border-[1.5px] border-[#D5A74B] bg-transparent px-7 py-4 font-extrabold text-[#D5A74B] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#34272A]"
              >
                <MessageCircle size={20} strokeWidth={2} />
                واتساب {client.phone2}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
