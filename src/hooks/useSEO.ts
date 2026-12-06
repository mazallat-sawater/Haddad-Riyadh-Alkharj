
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { client } from "@/config/client";

interface SEOProps {
  title: string;
  description: string;
  keywords?: string | string[];
  image?: string;
  url?: string;
  type?: string;
  structuredData?: object | null;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  faqSchema?: object | null;
  breadcrumbSchema?: object | null;
  articleSchema?: object | null;
  localBusinessSchema?: object | null;
  preloadImages?: string[];
  preconnect?: string[];
}

const SITE_URL = (client.siteUrl || "").replace(/\/$/, "");

const resolveUrl = (value?: string) => {
  if (!value) return "";

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (!SITE_URL) {
    return "";
  }

  return `${SITE_URL}${value.startsWith("/") ? "" : "/"}${value}`;
};

export const useSEO = ({
  title,
  description,
  keywords,
  image,
  url,
  type = "website",
  structuredData,
  canonical,
  ogImage,
  ogType,
  faqSchema,
  breadcrumbSchema,
  articleSchema,
  localBusinessSchema,
  preloadImages,
  preconnect,
}: SEOProps) => {
  const location = useLocation();

  const isAdminPage = location.pathname.startsWith("/admin");

  const resolvedImage = resolveUrl(
    ogImage || image || "/logo.svg"
  );

  const resolvedUrl = resolveUrl(
    canonical || url || location.pathname
  );

  const resolvedType = ogType || type;

  const resolvedKeywords = Array.isArray(keywords)
    ? keywords.join(", ")
    : keywords;

  useEffect(() => {
    document.title = title;

    const updateMetaTag = (
      name: string,
      content: string,
      property = false
    ) => {
      const attribute = property ? "property" : "name";

      let element = document.querySelector(
        `meta[${attribute}="${name}"]`
      ) as HTMLMetaElement | null;

      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
      }

      element.setAttribute("content", content);
    };

    const removeMetaTag = (
      name: string,
      property = false
    ) => {
      const attribute = property ? "property" : "name";

      document
        .querySelector(`meta[${attribute}="${name}"]`)
        ?.remove();
    };

    // منع فهرسة صفحات الإدارة
    if (isAdminPage) {
      updateMetaTag("robots", "noindex, nofollow");
    } else {
      updateMetaTag("robots", "index, follow");
    }

    // البيانات الأساسية
    updateMetaTag("description", description);

    if (resolvedKeywords) {
      updateMetaTag("keywords", resolvedKeywords);
    } else {
      removeMetaTag("keywords");
    }

    // Open Graph
    updateMetaTag("og:title", title, true);
    updateMetaTag("og:description", description, true);
    updateMetaTag("og:type", resolvedType, true);
    updateMetaTag("og:locale", "ar_SA", true);
    updateMetaTag("og:site_name", client.companyName, true);

    if (resolvedImage) {
      updateMetaTag("og:image", resolvedImage, true);
      updateMetaTag("twitter:image", resolvedImage);
    } else {
      removeMetaTag("og:image", true);
      removeMetaTag("twitter:image");
    }

    // Canonical و OG URL
    if (resolvedUrl) {
      updateMetaTag("og:url", resolvedUrl, true);

      let canonicalElement = document.querySelector(
        'link[rel="canonical"]'
      ) as HTMLLinkElement | null;

      if (!canonicalElement) {
        canonicalElement = document.createElement("link");
        canonicalElement.rel = "canonical";
        document.head.appendChild(canonicalElement);
      }

      canonicalElement.href = resolvedUrl;
    } else {
      removeMetaTag("og:url", true);

      document
        .querySelector('link[rel="canonical"]')
        ?.remove();
    }

    // Twitter
    updateMetaTag("twitter:card", "summary_large_image");
    updateMetaTag("twitter:title", title);
    updateMetaTag("twitter:description", description);

    // إعدادات المتصفح
    updateMetaTag("theme-color", client.primaryColor);
    updateMetaTag("apple-mobile-web-app-capable", "yes");
    updateMetaTag(
      "apple-mobile-web-app-status-bar-style",
      "default"
    );

    // Structured Data
    const schemas = [
      structuredData,
      faqSchema,
      breadcrumbSchema,
      articleSchema,
      localBusinessSchema,
    ].filter(
      (schema): schema is object => Boolean(schema)
    );

    let scriptElement = document.querySelector(
      'script[type="application/ld+json"][data-seo="true"]'
    ) as HTMLScriptElement | null;

    if (schemas.length > 0 && !isAdminPage) {
      if (!scriptElement) {
        scriptElement = document.createElement("script");
        scriptElement.type = "application/ld+json";
        scriptElement.setAttribute("data-seo", "true");
        document.head.appendChild(scriptElement);
      }

      scriptElement.textContent = JSON.stringify(
        schemas.length === 1
          ? schemas[0]
          : {
              "@context": "https://schema.org",
              "@graph": schemas.map((schema) => {
                const schemaData = {
                  ...schema,
                } as Record<string, unknown>;

                delete schemaData["@context"];

                return schemaData;
              }),
            }
      );
    } else if (scriptElement) {
      scriptElement.remove();
    }

    // تحميل الصور المهمة مسبقًا
    preloadImages?.forEach((src) => {
      const href = resolveUrl(src) || src;

      if (!href) return;

      const exists = Array.from(
        document.querySelectorAll<HTMLLinkElement>(
          'link[rel="preload"][as="image"]'
        )
      ).some((link) => link.href === new URL(
        href,
        document.baseURI
      ).href);

      if (!exists) {
        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = href;
        document.head.appendChild(link);
      }
    });

    // الاتصال المسبق بالمصادر الخارجية
    preconnect?.forEach((origin) => {
      const exists = Array.from(
        document.querySelectorAll<HTMLLinkElement>(
          'link[rel="preconnect"]'
        )
      ).some((link) => link.href === origin);

      if (!exists) {
        const link = document.createElement("link");
        link.rel = "preconnect";
        link.href = origin;
        link.crossOrigin = "anonymous";
        document.head.appendChild(link);
      }
    });
  }, [
    title,
    description,
    resolvedKeywords,
    resolvedImage,
    resolvedUrl,
    resolvedType,
    structuredData,
    faqSchema,
    breadcrumbSchema,
    articleSchema,
    localBusinessSchema,
    preloadImages,
    preconnect,
    isAdminPage,
  ]);
};
