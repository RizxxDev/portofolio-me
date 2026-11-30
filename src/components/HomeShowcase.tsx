"use client";

import { useCallback, useState } from "react";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { WorkShowcase } from "@/components/WorkShowcase";
import { GallerySection } from "@/components/GallerySection";
import { SocialFlipCards } from "@/components/SocialFlipCards";
import { Footer } from "@/components/Footer";
import { useLoaderSession } from "@/components/MotionProvider";

export function HomeShowcase() {
  const { hasPlayed } = useLoaderSession();
  const [heroReady, setHeroReady] = useState(hasPlayed);

  const handleReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <>
      <Loader onReady={handleReady} />
      <Navbar />
      <main id="konten-utama" tabIndex={-1} className="outline-none">
        <Hero ready={heroReady} />
        <About />
        <ExperienceTimeline />
        <WorkShowcase />
        <GallerySection />
        <SocialFlipCards />
      </main>
      <Footer />
    </>
  );
}
