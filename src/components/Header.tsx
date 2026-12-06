import {
  Phone,
  MessageCircle,
  Menu,
  X,
  Instagram,
  ChevronDown,
  ArrowLeft,
  Car,
  Shield,
  Warehouse,
  Layers,
  Trees,
  Home,
  Fence,
  Hammer,
  Umbrella,
  Sparkles,
} from "lucide-react";

import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { client, contactLinks } from "@/config/client";

const logoPath = `${import.meta.env.BASE_URL}icon1/icon.webp`;

const serviceLinks = [
  { label: "مظلات السيارات والمنازل", path: "/canopies-detail", icon: Car },
  { label: "السواتر", path: "/sawnter-detail", icon: Shield },
  { label: "البرجولات", path: "/woodcladding-detail", icon: Trees },
  { label: "الهناجر والمستودعات", path: "/warehouses-detail", icon: Warehouse },
  { label: "الساندوتش بانل", path: "/sandwich-panel-detail", icon: Layers },
  { label: "مظلات الخيزران", path: "/cladding-detail", icon: Umbrella },
  { label: "أعمال الحدادة والتسوير", path: "/fencing-detail", icon: Fence },
  { label: "ترميمات المنازل", path: "/doors-detail", icon: Home },
];

const navLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "أعمالنا", href: "#portfolio" },
  { label: "من نحن", href: "#about" },
  { label: "تواصل معنا", href: "#contact" },
];

export const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const servicesRef = useRef<HTMLDivElement>(null);

  const isServicePage = serviceLinks.some(
    (service) => service.path === location.pathname
  );

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        servicesRef.current &&
        !servicesRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    setServicesOpen(false);
  };

  return (
    <>
      <header
        dir="rtl"
        className={`fixed inset-x-0 top-0 z-50 border-b border-white/10 transition-all duration-300 ${
          scrolled
            ? "bg-[#542B35] shadow-xl shadow-black/10"
            : "bg-[#542B35]/95 backdrop-blur-md"
        }`}
      >
        <div className="container mx-auto flex h-[76px] items-center justify-between px-4 lg:h-[82px]">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
            aria-label="الصفحة الرئيسية"
          >
            <img
              src={logoPath}
              alt={client.companyName}
              className="h-12 w-12 rounded-lg object-contain sm:h-14 sm:w-14"
            />

            <div className="flex flex-col">
              <span className="text-base font-extrabold leading-tight text-white sm:text-lg">
                {client.shortName}
              </span>
              <span className="mt-1 text-[10px] font-medium text-[#D5A74B] sm:text-xs">
                للمظلات والسواتر وأعمال الحدادة
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-3 lg:flex xl:gap-5">
            <Link
              to="/#home"
              className="relative py-2 text-sm font-semibold text-white/90 transition-colors hover:text-[#D5A74B] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:bg-[#D5A74B] after:transition-all after:duration-300 hover:after:w-full"
            >
              الرئيسية
            </Link>

            {/* Services Mega Menu */}
            <div ref={servicesRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesOpen((open) => !open)}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                className={`relative flex items-center gap-2 py-2 text-sm font-bold transition-colors ${
                  isServicePage || servicesOpen
                    ? "text-[#D5A74B]"
                    : "text-white/90 hover:text-[#D5A74B]"
                }`}
              >
                خدماتنا

                <ChevronDown
                  size={17}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Desktop Mega Menu */}
              <div
                className={`fixed right-1/2 top-[82px] z-[70] w-[min(920px,calc(100vw-32px))] translate-x-1/2 pt-3 transition-all duration-300 ${
                  servicesOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-3 opacity-0 pointer-events-none"
                }`}
              >
                <div className="max-h-[calc(100vh-110px)] overflow-y-auto overflow-x-hidden rounded-2xl border border-[#E8DDD8] bg-[#F8F5F2] shadow-2xl shadow-black/20">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#E8DDD8] bg-white px-6 py-5 sm:flex-row sm:items-center sm:px-8">
                    <div>
                      <div className="mb-2 flex items-center gap-2">
                        <span className="h-1 w-7 rounded-full bg-[#D5A74B]" />
                        <span className="text-xs font-bold tracking-wider text-[#8A5360]">
                          خدماتنا
                        </span>
                      </div>

                      <h3 className="text-lg font-black text-[#34272A] sm:text-xl">
                        اكتشف خدماتنا المتنوعة
                      </h3>

                      <p className="mt-1 text-xs text-[#65565A] sm:text-sm">
                        حلول متكاملة للمظلات والسواتر وأعمال الحدادة
                      </p>
                    </div>

                    <div className="hidden h-12 w-12 items-center justify-center rounded-xl bg-[#542B35]/5 text-[#D5A74B] sm:flex">
                      <Sparkles size={25} />
                    </div>
                  </div>

                  {/* Service Cards */}
                  <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-3 sm:gap-4 sm:p-6">
                    {serviceLinks.map((service) => {
                      const Icon = service.icon;
                      const active = location.pathname === service.path;

                      return (
                        <Link
                          key={service.path}
                          to={service.path}
                          onClick={() => setServicesOpen(false)}
                          className={`group relative flex min-h-[88px] items-center gap-3 overflow-hidden rounded-xl border p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:min-h-[96px] sm:gap-4 sm:p-4 ${
                            active
                              ? "border-[#D5A74B] bg-[#542B35] text-white shadow-md"
                              : "border-[#E8DDD8] bg-white text-[#34272A] hover:border-[#D5A74B] hover:bg-[#542B35]"
                          }`}
                        >
                          <span
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors sm:h-12 sm:w-12 ${
                              active
                                ? "bg-[#D5A74B] text-[#34272A]"
                                : "bg-[#F8F5F2] text-[#542B35] group-hover:bg-[#D5A74B] group-hover:text-[#34272A]"
                            }`}
                          >
                            <Icon size={22} strokeWidth={1.8} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span
                              className={`block text-xs font-extrabold leading-6 transition-colors sm:text-sm ${
                                active
                                  ? "text-white"
                                  : "text-[#34272A] group-hover:text-white"
                              }`}
                            >
                              {service.label}
                            </span>

                            <span
                              className={`mt-0.5 block text-[10px] transition-colors sm:text-xs ${
                                active
                                  ? "text-white/60"
                                  : "text-[#9A8588] group-hover:text-white/65"
                              }`}
                            >
                              اكتشف الخدمة
                            </span>
                          </span>

                          <ArrowLeft
                            size={15}
                            className="shrink-0 text-[#D5A74B] transition-all duration-300 group-hover:-translate-x-1"
                          />

                          {active && (
                            <span className="absolute right-0 top-0 h-full w-1 bg-[#D5A74B]" />
                          )}
                        </Link>
                      );
                    })}
                  </div>

                  {/* Menu Footer */}
                  <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E8DDD8] bg-white px-6 py-4 sm:flex-row sm:px-8">
                    <p className="text-xs font-medium text-[#65565A]">
                      نخدم الرياض والخرج
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">
                      <a
                        href={contactLinks.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#542B35] transition-colors hover:text-[#D5A74B]"
                      >
                        <MessageCircle size={16} />
                        واتساب 1
                      </a>

                      <a
                        href={contactLinks.whatsapp2}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-[#542B35] transition-colors hover:text-[#D5A74B]"
                      >
                        <MessageCircle size={16} />
                        واتساب 2
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {navLinks.slice(1).map((item) => (
              <Link
                key={item.href}
                to={`/${item.href}`}
                className="relative py-2 text-sm font-semibold text-white/90 transition-colors hover:text-[#D5A74B] after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:bg-[#D5A74B] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
            <div className="flex flex-col gap-1">
              <a
                href={contactLinks.phone}
                className="flex items-center gap-2 text-xs font-bold text-[#D5A74B] transition-colors hover:text-white"
                dir="ltr"
              >
                <Phone size={14} />
                <span>{client.phone}</span>
              </a>

              <a
                href={contactLinks.phone2}
                className="flex items-center gap-2 text-xs font-bold text-[#D5A74B] transition-colors hover:text-white"
                dir="ltr"
              >
                <Phone size={14} />
                <span>{client.phone2}</span>
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={contactLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#D5A74B] px-3 py-2 text-xs font-extrabold text-[#34272A] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C2953D]"
              >
                <MessageCircle size={15} />
                واتساب 1
              </a>

              <a
                href={contactLinks.whatsapp2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D5A74B] px-3 py-2 text-xs font-extrabold text-[#D5A74B] transition-all hover:bg-[#D5A74B] hover:text-[#34272A]"
              >
                <MessageCircle size={15} />
                واتساب 2
              </a>
            </div>

            {client.instagram && (
              <a
                href={client.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white transition-colors hover:text-[#D5A74B]"
              >
                <Instagram size={20} />
              </a>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:border-[#D5A74B] hover:text-[#D5A74B] lg:hidden"
            aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[60] lg:hidden ${
          menuOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        <button
          type="button"
          aria-label="إغلاق القائمة"
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <aside
          dir="rtl"
          className={`absolute right-0 top-0 flex h-full w-[min(88%,390px)] flex-col bg-[#542B35] shadow-2xl transition-transform duration-300 ${
            menuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Mobile Header */}
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-5">
            <div className="flex items-center gap-3">
              <img
                src={logoPath}
                alt={client.companyName}
                className="h-11 w-11 rounded-lg object-contain"
              />

              <div>
                <span className="block font-extrabold text-white">
                  {client.shortName}
                </span>
                <span className="text-[10px] text-[#D5A74B]">
                  للمظلات والسواتر وأعمال الحدادة
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="إغلاق القائمة"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-white transition-colors hover:bg-white/10 hover:text-[#D5A74B]"
            >
              <X size={23} />
            </button>
          </div>

          {/* Mobile Navigation */}
          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-5 py-6">
            <Link
              to="/#home"
              onClick={closeMenu}
              className="border-b border-white/10 py-4 text-base font-bold text-white/90 transition-colors hover:text-[#D5A74B]"
            >
              الرئيسية
            </Link>

            {/* Mobile Services */}
            <div className="border-b border-white/10">
              <button
                type="button"
                onClick={() => setServicesOpen(!servicesOpen)}
                aria-expanded={servicesOpen}
                className={`flex w-full items-center justify-between py-4 text-base font-extrabold transition-colors ${
                  isServicePage || servicesOpen
                    ? "text-[#D5A74B]"
                    : "text-white/90 hover:text-[#D5A74B]"
                }`}
              >
                خدماتنا

                <ChevronDown
                  size={20}
                  className={`transition-transform duration-300 ${
                    servicesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-300 ${
                  servicesOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="mb-4 space-y-2 rounded-xl bg-[#34272A]/35 p-3">
                    {serviceLinks.map((service) => {
                      const Icon = service.icon;
                      const active = location.pathname === service.path;

                      return (
                        <Link
                          key={service.path}
                          to={service.path}
                          onClick={closeMenu}
                          className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-all ${
                            active
                              ? "bg-[#D5A74B] font-extrabold text-[#34272A]"
                              : "font-semibold text-white/90 hover:bg-white/10 hover:text-[#D5A74B]"
                          }`}
                        >
                          <Icon size={18} className="shrink-0" />
                          <span className="flex-1">{service.label}</span>
                          <ArrowLeft size={14} className="shrink-0 opacity-70" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {navLinks.slice(1).map((item) => (
              <Link
                key={item.href}
                to={`/${item.href}`}
                onClick={closeMenu}
                className="border-b border-white/10 py-4 text-base font-bold text-white/90 transition-colors hover:pr-2 hover:text-[#D5A74B]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Contact */}
          <div className="shrink-0 space-y-3 border-t border-white/10 p-5">
            <a
              href={contactLinks.phone}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#D5A74B]/60 py-3 font-bold text-[#D5A74B]"
              dir="ltr"
            >
              <Phone size={18} />
              {client.phone}
            </a>

            <a
              href={contactLinks.phone2}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#D5A74B]/60 py-3 font-bold text-[#D5A74B]"
              dir="ltr"
            >
              <Phone size={18} />
              {client.phone2}
            </a>

            <a
              href={contactLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg bg-[#D5A74B] py-3 font-extrabold text-[#34272A] transition-colors hover:bg-[#C2953D]"
            >
              <MessageCircle size={19} />
              واتساب الرقم الأول
            </a>

            <a
              href={contactLinks.whatsapp2}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-lg border border-[#D5A74B] py-3 font-extrabold text-[#D5A74B] transition-colors hover:bg-[#D5A74B] hover:text-[#34272A]"
            >
              <MessageCircle size={19} />
              واتساب الرقم الثاني
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};
