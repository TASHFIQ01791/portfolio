import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { Contact } from "@/components/sections/contact";
import { EducationSection } from "@/components/sections/education";
import { ExperienceSection } from "@/components/sections/experience";
import { Expertise } from "@/components/sections/expertise";
import { GallerySection } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { FloatingWhatsapp } from "@/components/ui/floating-whatsapp";
import { personal } from "@/data/personal";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personal.name.en,
  jobTitle: "Junior Instructor",
  email: `mailto:${personal.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Chattogram", addressCountry: "BD" },
  worksFor: { "@type": "EducationalOrganization", name: "National Institute of Technology (NIT)" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Premier University, Chittagong" },
  sameAs: [personal.links.github.url, personal.links.linkedin.url].filter(Boolean),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <Skills />
        <ExperienceSection />
        <Projects />
        <EducationSection />
        <Achievements />
        <GallerySection />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsapp />
    </>
  );
}