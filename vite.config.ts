
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "fs";

const routes = {
  "canopies-detail": {
    title: "مظلات الرياض والخرج | مظلات سيارات ومنازل | أبو ريان",
    description:
      "تنفيذ وتركيب مظلات السيارات والمنازل والأحواش والمساحات الخارجية في الرياض والخرج، بتصاميم متنوعة وخامات مناسبة لمختلف الاستخدامات.",
  },
  "fencing-detail": {
    title: "سواتر الرياض والخرج | تركيب سواتر للمنازل والمنشآت",
    description:
      "تنفيذ وتركيب السواتر في الرياض والخرج للمنازل والأحواش والمنشآت، بخيارات متنوعة تساعد على توفير الخصوصية والحماية.",
  },
  "sawnter-detail": {
    title: "تركيب سواتر الرياض والخرج | مؤسسة أبو ريان",
    description:
      "مؤسسة أبو ريان لتنفيذ وتركيب سواتر المنازل والأحواش والمنشآت في الرياض والخرج، بخيارات متنوعة من السواتر المناسبة لاحتياجاتك.",
  },
  "sandwich-panel-detail": {
    title: "ساندوتش بانل الرياض والخرج | تركيب ألواح ساندوتش بانل",
    description:
      "تنفيذ وتركيب ألواح الساندوتش بانل في الرياض والخرج للمستودعات والمنشآت والتغطيات، مع حلول تناسب متطلبات المشاريع المختلفة.",
  },
  "shutters-detail": {
    title: "شتر الرياض والخرج | تركيب شتر للمنازل والمنشآت",
    description:
      "تنفيذ وتركيب الشتر في الرياض والخرج للمنازل والمنشآت، بحلول عملية تناسب الاستخدامات المختلفة والتصاميم المطلوبة.",
  },
  "warehouses-detail": {
    title: "هناجر ومستودعات الرياض والخرج | تنفيذ هناجر حديد",
    description:
      "تنفيذ الهناجر والمستودعات والهياكل الحديدية في الرياض والخرج، مع حلول تناسب المشاريع والمنشآت المختلفة.",
  },
  "cladding-detail": {
    title: "مظلات خيزران الرياض والخرج | تنفيذ وتركيب مظلات خيزران",
    description:
      "تنفيذ وتركيب مظلات الخيزران في الرياض والخرج للمنازل والحدائق والجلسات والمساحات الخارجية بتصاميم متنوعة.",
  },
  "doors-detail": {
    title: "أعمال الحديد والأبواب الرياض والخرج | مؤسسة أبو ريان",
    description:
      "تنفيذ أعمال الحديد والأبواب للمنازل والمنشآت في الرياض والخرج، وفق احتياجات المشروع والتصميم المطلوب.",
  },
  "LaserShutters-detail": {
    title: "سواتر ليزر الرياض والخرج | تصاميم وتركيب سواتر ليزر",
    description:
      "تنفيذ وتركيب سواتر الليزر في الرياض والخرج بتصاميم متنوعة للمنازل والأحواش والمنشآت، بما يناسب احتياجات الخصوصية والمظهر.",
  },
  "woodcladding-detail": {
    title: "برجولات الرياض والخرج | برجولات وجلسات خارجية",
    description:
      "تصميم وتنفيذ البرجولات للمنازل والفلل والحدائق والمساحات الخارجية في الرياض والخرج، بتصاميم متنوعة.",
  },
  "pyramidal-canopies-detail": {
    title: "مظلات هرمية الرياض والخرج | تنفيذ مظلات هرمية",
    description:
      "تنفيذ وتركيب المظلات الهرمية في الرياض والخرج للمواقف والمنازل والمساحات الخارجية، بتصاميم مناسبة لمختلف المواقع.",
  },
  "garden-canopies-detail": {
    title: "مظلات حدائق الرياض والخرج | مظلات جلسات خارجية",
    description:
      "تنفيذ مظلات الحدائق والجلسات الخارجية في الرياض والخرج، لتجهيز المساحات الخارجية بتصاميم عملية ومتنوعة.",
  },
  "pool-canopies-detail": {
    title: "مظلات مسابح الرياض والخرج | تنفيذ مظلات المسابح",
    description:
      "تنفيذ مظلات المسابح في الرياض والخرج لتغطية المساحات المحيطة بالمسبح وتوفير الظل، بتصاميم تناسب الموقع.",
  },
  "french-canopies-detail": {
    title: "مظلات فرنسية الرياض والخرج | تركيب مظلات فرنسية",
    description:
      "تنفيذ وتركيب المظلات الفرنسية في الرياض والخرج للمنازل والواجهات والنوافذ والمساحات الخارجية بتصاميم متنوعة.",
  },
};

export default defineConfig(({ mode }) => ({
  base: "/Haddad-Riyadh-Alkharj/",

  server: {
    host: true,
    port: 8080,
    open: true,
  },

  preview: {
    host: true,
    port: 4173,
    open: true,
  },

  plugins: [
    react(),

    {
      name: "github-pages-seo-pages",

      closeBundle() {
        if (mode !== "production") return;

        const indexPath = "dist/index.html";

        if (!existsSync(indexPath)) {
          throw new Error("ملف dist/index.html غير موجود.");
        }

        const originalHtml = readFileSync(indexPath, "utf8");

        // إنشاء صفحات HTML مستقلة بمعلومات SEO خاصة بكل صفحة
        for (const [route, seo] of Object.entries(routes)) {
          const routeDir = path.join("dist", route);

          mkdirSync(routeDir, { recursive: true });

          const canonicalUrl =
            `https://mazallat-sawater.github.io/Haddad-Riyadh-Alkharj/${route}`;

          let html = originalHtml;

          html = html.replace(
            /<title>[\s\S]*?<\/title>/i,
            `<title>${seo.title}</title>`
          );

          html = html.replace(
            /<meta\s+name=["']description["'][^>]*>/i,
            `<meta name="description" content="${seo.description}">`
          );

          html = html.replace(
            /<link\s+rel=["']canonical["'][^>]*>/i,
            `<link rel="canonical" href="${canonicalUrl}">`
          );

          html = html.replace(
            /<\/head>/i,
            `<link rel="canonical" href="${canonicalUrl}">\n</head>`
          );

          writeFileSync(
            path.join(routeDir, "index.html"),
            html,
            "utf8"
          );
        }

        // الاحتفاظ بنسخة 404 لدعم التنقل داخل React Router
        copyFileSync(indexPath, "dist/404.html");

        // نسخ إعدادات الاستضافة عند وجودها
        for (const file of ["public/.htaccess", "public/web.config"]) {
          if (existsSync(file)) {
            copyFileSync(file, path.join("dist", path.basename(file)));
          }
        }

        console.log(
          `تم إنشاء ${Object.keys(routes).length} صفحة HTML مستقلة بنجاح.`
        );
      },
    },
  ],

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    cssCodeSplit: true,

    minify: mode === "production" ? "esbuild" : false,

    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": [
            "react",
            "react-dom",
            "react-router-dom",
          ],
        },
      },
    },

    chunkSizeWarningLimit: 1000,
  },
}));
