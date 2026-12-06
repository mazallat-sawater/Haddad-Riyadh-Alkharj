
/** بيانات العميل — مؤسسة أبو ريان */

export const client = {
  companyName: "مؤسسة أبو ريان",
  shortName: "أبو ريان",
  ownerName: "",
  tagline: "حداد مظلات وسواتر الرياض والخرج",

  city: "الرياض والخرج",
  phone: "0544833545",
  phoneIntl: "966544833545",
  phone2: "0534045701",
  phone2Intl: "966534045701",

  siteUrl: "",
  instagram: "",
  mapsUrl: "",

  accentColor: "#D5A74B",
  primaryColor: "#542B35",

  description:
    "مؤسسة أبو ريان متخصصة في تنفيذ وتركيب مظلات السيارات والمنازل والسواتر والبرجولات والهناجر والساندوتش بانل ومظلات الخيزران ومختلف أعمال الحدادة وترميمات المنازل في الرياض والخرج.",

  hero: {
    title: "مظلات وسواتر الرياض والخرج",
    subtitle: "مؤسسة أبو ريان — جودة في التنفيذ واهتمام بالتفاصيل",
    paragraph1:
      "نقدم خدمات تنفيذ المظلات والسواتر والبرجولات وأعمال الحدادة بتصاميم متنوعة تناسب المنازل والمنشآت.",
    paragraph2:
      "نخدم الرياض والخرج ونحرص على تقديم أعمال متقنة وحلول عملية تناسب احتياجات عملائنا.",
  },

  services: [
    {
      title: "المظلات",
      description: "تنفيذ مظلات السيارات والمنازل والمساحات الخارجية.",
      link: "/canopies-detail",
    },
    {
      title: "السواتر",
      description: "تنفيذ السواتر بمختلف أنواعها لتوفير الخصوصية والحماية.",
      link: "/sawnter-detail",
    },
    {
      title: "البرجولات",
      description: "تصميم وتنفيذ البرجولات للمنازل والحدائق.",
      link: "/woodcladding-detail",
    },
    {
      title: "الهناجر والمستودعات",
      description: "تنفيذ الهناجر والمستودعات والهياكل الحديدية.",
      link: "/warehouses-detail",
    },
    {
      title: "الساندوتش بانل",
      description: "تنفيذ وتركيب ألواح الساندوتش بانل.",
      link: "/sandwich-panel-detail",
    },
    {
      title: "مظلات الخيزران",
      description: "تنفيذ مظلات الخيزران للمساحات الخارجية.",
      link: "/cladding-detail",
    },
    {
      title: "أعمال الحدادة",
      description: "تنفيذ مختلف أعمال الحدادة حسب الطلب.",
      link: "/fencing-detail",
    },
    {
      title: "ترميمات المنازل",
      description: "تنفيذ أعمال ترميم وصيانة المنازل.",
      link: "/doors-detail",
    },
  ],

  navLinks: [
    { label: "الرئيسية", to: "/#home" },
    { label: "المظلات", to: "/canopies-detail" },
    { label: "السواتر", to: "/sawnter-detail" },
    { label: "أعمالنا", to: "/#portfolio" },
    { label: "من نحن", to: "/#about" },
    { label: "تواصل معنا", to: "/#contact" },
  ],

  projects: [
    {
      title: "المظلات",
      description: "تنفيذ مظلات السيارات والمنازل والمساحات الخارجية.",
      link: "/canopies-detail",
    },
    {
      title: "السواتر",
      description: "تنفيذ السواتر للمنازل والمنشآت.",
      link: "/sawnter-detail",
    },
    {
      title: "الهناجر",
      description: "تنفيذ الهناجر والمستودعات الحديدية.",
      link: "/warehouses-detail",
    },
    {
      title: "البرجولات",
      description: "تنفيذ البرجولات بتصاميم متنوعة.",
      link: "/woodcladding-detail",
    },
  ],
} as const;

const whatsappMessage = encodeURIComponent(
  "مرحباً، أرغب في الاستفسار عن خدمات مؤسسة أبو ريان للمظلات والسواتر وأعمال الحدادة."
);

export const contactLinks = {
  phone: `tel:${client.phone}`,
  phone2: `tel:${client.phone2}`,

  whatsapp: `https://wa.me/${client.phoneIntl}?text=${whatsappMessage}`,
  whatsapp2: `https://wa.me/${client.phone2Intl}?text=${whatsappMessage}`,

  whatsappShort: `https://wa.me/${client.phoneIntl}`,
  whatsappShort2: `https://wa.me/${client.phone2Intl}`,

  instagram: client.instagram,
};
