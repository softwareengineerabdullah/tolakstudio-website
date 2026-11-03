"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ServicesSection from "@/components/sections/ServicesSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import PackagesSection from "@/components/sections/PackagesSection";
import ReferencesSection from "@/components/sections/ReferencesSection";
import TeamSection from "@/components/sections/TeamSection";
import AboutSection from "@/components/sections/AboutSection";
import ContactSection from "@/components/sections/ContactSection";
import PageLoader from "@/components/ui/PageLoader";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function HomePage() {
  return (
    <>
      {/* ── Açılış animasyonu ── */}
      <PageLoader />

      <Navbar />
      <main>
        {/* Hero — kendi animasyonları var, ek delay gerekmiyor */}
        <HeroSection />

        {/* Services */}
        <ScrollReveal direction="up" delay={0}>
          <ServicesSection />
        </ScrollReveal>

        {/* Packages */}
        <PackagesSection />

        {/* Projects */}
        <ScrollReveal direction="up" delay={0}>
          <ProjectsSection />
        </ScrollReveal>


        {/* References */}
        <ScrollReveal direction="up" delay={0}>
          <ReferencesSection />
        </ScrollReveal>

        <TeamSection />

        {/* About */}
        <ScrollReveal direction="left" delay={0}>
          <AboutSection />
        </ScrollReveal>

        {/* Contact */}
        <ScrollReveal direction="up" delay={0}>
          <ContactSection />
        </ScrollReveal>
      </main>
      <ScrollReveal direction="up" delay={0}>
        <Footer />
      </ScrollReveal>
    </>
  );
}
