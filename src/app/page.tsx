import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import DetailsSection from "@/components/DetailsSection";
import ContactBanner from "@/components/ContactBanner";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#F9FBFE]">
      <Navbar />

      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <DetailsSection />
        <ContactBanner />
      </main>

      <Footer />
    </div>
  );
}
