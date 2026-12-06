
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { Gallery } from "@/components/Gallery";
import { Projects } from "@/components/Projects";
import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { FAQ } from "@/components/FAQ";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

import { useSEO } from "@/hooks/useSEO";
import { seoData } from "@/utils/seo/seoData";

const Index = () => {
  const seoInfo = seoData.home;

  useSEO({
    ...seoInfo,
  });

  return (
    <div dir="rtl" className="min-h-screen bg-[#F7F5EF]">
      <Header />

      <main>
        <Hero />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Projects />
        <About />
        <Blog />
        <FAQ />
        <Contact />
      </main>

      <Footer />
    </div>
  );
};

export default Index;
