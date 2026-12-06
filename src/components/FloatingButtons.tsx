
import { MessageCircle, Phone } from "lucide-react";
import { contactLinks } from "@/config/client";

const FloatingButtons = () => {
  return (
    <div
      dir="rtl"
      className="fixed bottom-4 left-4 z-[60] flex flex-col gap-3 md:bottom-6 md:left-6 md:gap-4"
    >
      {/* WhatsApp */}
      <a
        href={contactLinks.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل معنا عبر واتساب"
        title="تواصل معنا عبر واتساب"
        className="group flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-all duration-300 hover:scale-110 hover:bg-[#128C7E] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 md:h-14 md:w-14"
        style={{ animation: "whatsappPulse 2.5s ease-in-out infinite" }}
      >
        <MessageCircle
          size={25}
          strokeWidth={2.3}
          className="transition-transform duration-300 group-hover:rotate-6"
        />

        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-[#1A4140] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 md:block">
          تواصل معنا عبر الواتساب
        </span>
      </a>

      {/* Phone */}
      <a
        href={contactLinks.phone}
        aria-label="اتصل بنا الآن"
        title="اتصل بنا الآن"
        className="group flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#D5A74B] bg-[#1A4140] text-[#D5A74B] shadow-lg shadow-[#1A4140]/25 transition-all duration-300 hover:scale-110 hover:bg-[#234E4D] hover:text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#D5A74B]/40 md:h-14 md:w-14"
      >
        <Phone
          size={24}
          strokeWidth={2.3}
          className="transition-transform duration-300 group-hover:rotate-[-12deg]"
        />

        <span className="pointer-events-none absolute left-full ml-3 hidden whitespace-nowrap rounded-lg bg-[#1A4140] px-3 py-2 text-xs font-bold text-white opacity-0 shadow-lg transition-all duration-300 group-hover:opacity-100 md:block">
          اتصل بنا الآن
        </span>
      </a>
    </div>
  );
};

export default FloatingButtons;
