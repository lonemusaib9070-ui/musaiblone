import Script from "next/script";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { ServicesSection } from "@/components/portfolio/ServicesSection";
import { TimelineSection } from "@/components/portfolio/TimelineSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { FaqSection, faqJsonLd } from "@/components/portfolio/FaqSection";
import { ContactSection } from "@/components/portfolio/ContactSection";

export default function HomePage() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Musaib Lone",
    jobTitle: "Web Designer & Web Developer",
    description:
      "Professional web developer and designer based in Sopore, Kashmir, India. Specializing in Next.js, WordPress, Laravel, SEO, and Google Ads services for businesses in Kashmir and worldwide.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tujjar Sharif",
      addressRegion: "Baramulla, Jammu & Kashmir",
      addressLocality: "Sopore",
      postalCode: "193201",
      addressCountry: "IN",
    },
    telephone: "+919682697497",
    email: "support@musaiblone.com",
    sameAs: [
      "https://x.com/lonemusaib9070",
      "https://www.instagram.com/musaib_dev/",
      "https://in.linkedin.com/in/musaib-ashraf-ab453b308",
      "https://www.youtube.com/@Musaiblone9070",
    ],
    areaServed: ["Kashmir", "Sopore", "Srinagar", "Baramulla", "India", "Worldwide"],
    url: `${baseUrl}/`,
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": ["Person", "LocalBusiness"],
    name: "Musaib Lone",
    jobTitle: "Web Designer & Web Developer",
    description:
      "Professional web developer and designer based in Sopore, Kashmir, India. Specializing in Next.js, WordPress, Laravel, SEO, and Google Ads.",
    url: `${baseUrl}/`,
    telephone: "+919682697497",
    email: "support@musaiblone.com",
    areaServed: ["Kashmir", "Sopore", "Srinagar", "Baramulla", "India", "Worldwide"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Tujjar Sharif",
      addressRegion: "Baramulla, Jammu & Kashmir",
      addressLocality: "Sopore",
      postalCode: "193201",
      addressCountry: "IN",
    },
    makesOffer: [
      "Web Development",
      "SEO",
      "WordPress",
      "Google Ads",
      "App Development",
      "Social Media Management",
      "Graphic Design",
    ],
    sameAs: [
      "https://x.com/lonemusaib9070",
      "https://www.instagram.com/musaib_dev/",
      "https://in.linkedin.com/in/musaib-ashraf-ab453b308",
      "https://www.youtube.com/@Musaiblone9070",
    ],
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
    ],
  };

  return (
    <>
      <Script
        id="jsonld-person"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <Script
        id="jsonld-localbusiness"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }}
      />
      <Script
        id="jsonld-breadcrumbs"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <Script
        id="jsonld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <HeroSection />
      <ServicesSection />
      <TimelineSection />
      <ProjectsSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
    </>
  );
}
