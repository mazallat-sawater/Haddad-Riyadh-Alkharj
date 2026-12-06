
import {
  Phone,
  MessageCircle,
  MapPin,
  ArrowLeft,
  Instagram,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import { client, contactLinks } from "@/config/client";

export const Footer = () => {
  return (
    <footer
      dir="rtl"
      className="relative overflow-hidden border-t border-[#80535B]/40 bg-gradient-to-b from-[#542B35] to-[#34272A] text-white"
    >
      {/* لمسات لونية هادئة */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#8A5360]/25 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-72 w-72 rounded-full bg-[#D5A74B]/10 blur-3xl" />

      <div className="container relative z-10 mx-auto px-5 pb-7 pt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-[#80535B]/40 pb-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">

          {/* Company */}
          <div className="text-right">
            <Link to="/" className="mb-6 inline-flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}logo.svg`}
                alt={client.companyName}
                className="h-14 w-14 rounded-lg border border-[#D5A74B]/40 bg-[#34272A] p-1.5 object-contain"
                loading="lazy"
              />

              <div>
                <span className="block text-lg font-extrabold text-white">
                  {client.shortName}
                </span>
                <span className="mt-1 block text-xs font-semibold text-[#D5A74B]">
                  للمظلات والسواتر
                </span>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-8 text-[#F0E7E4]">
              {client.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="واتساب"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#80535B] bg-[#34272A] text-[#D5A74B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A]"
              >
                <MessageCircle size={19} strokeWidth={1.85} />
              </a>

              {client.instagram && (
                <a
                  href={client.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#80535B] bg-[#34272A] text-[#D5A74B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D5A74B] hover:bg-[#D5A74B] hover:text-[#34272A]"
                >
                  <Instagram size={19} strokeWidth={1.85} />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="text-right">
            <h3 className="mb-6 text-lg font-extrabold text-[#D5A74B]">
              روابط مهمة
            </h3>

            <div className="mb-5 h-[1.5px] w-12 rounded-full bg-[#D5A74B]" />

            <ul className="space-y-4">
              {client.navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-2 text-sm text-[#F0E7E4] transition-colors hover:text-[#D5A74B]"
                  >
                    <ArrowLeft
                      size={14}
                      strokeWidth={2}
                      className="text-[#D5A74B] transition-transform group-hover:-translate-x-1"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="text-right">
            <h3 className="mb-6 text-lg font-extrabold text-[#D5A74B]">
              خدماتنا
            </h3>

            <div className="mb-5 h-[1.5px] w-12 rounded-full bg-[#D5A74B]" />

            <ul className="space-y-4">
              {client.services.map((service) => (
                <li
                  key={service.title}
                  className="flex items-center gap-2 text-sm text-[#F0E7E4]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D5A74B]" />
                  {service.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="text-right">
            <h3 className="mb-6 text-lg font-extrabold text-[#D5A74B]">
              معلومات التواصل
            </h3>

            <div className="mb-5 h-[1.5px] w-12 rounded-full bg-[#D5A74B]" />

            <ul className="space-y-5">
              <li>
                <a
                  href={contactLinks.phone}
                  className="flex items-center gap-3 text-sm text-[#F0E7E4] transition-colors hover:text-[#D5A74B]"
                  dir="ltr"
                >
                  <Phone
                    size={19}
                    strokeWidth={1.85}
                    className="shrink-0 text-[#D5A74B]"
                  />
                  <span>{client.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={contactLinks.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#F0E7E4] transition-colors hover:text-[#D5A74B]"
                >
                  <MessageCircle
                    size={19}
                    strokeWidth={1.85}
                    className="shrink-0 text-[#D5A74B]"
                  />
                  <span>تواصل عبر واتساب</span>
                </a>
              </li>

              <li className="flex items-center gap-3 text-sm text-[#F0E7E4]">
                <MapPin
                  size={19}
                  strokeWidth={1.85}
                  className="shrink-0 text-[#D5A74B]"
                />
                <span>الرياض والخرج</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-right">
          <p className="text-xs leading-7 text-[#F0E7E4]/75">
            © {new Date().getFullYear()} {client.companyName}. جميع الحقوق محفوظة.
          </p>

          <a
            href="https://wa.me/967779098659"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#F0E7E4]/85 transition-colors hover:text-[#D5A74B]"
          >
            تنفيذ وتطوير
            <Heart size={13} className="text-[#D5A74B]" fill="#D5A74B" />
            م/حسام منور
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
