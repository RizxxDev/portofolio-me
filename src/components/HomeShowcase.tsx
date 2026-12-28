import { Navbar } from "@/components/Navbar";
import { OpeningSentence } from "@/components/OpeningSentence";
import { FeaturedWork } from "@/components/FeaturedWork";
import { WorkArchive } from "@/components/WorkArchive";
import { ContactSheetGallery } from "@/components/ContactSheetGallery";
import { GardenNotes } from "@/components/GardenNotes";
import { ListeningRoom } from "@/components/ListeningRoom";
import { ExperienceLedger } from "@/components/ExperienceLedger";
import { AboutColophon } from "@/components/AboutColophon";
import { Footer } from "@/components/Footer";

export function HomeShowcase() {
  return (
    <>
      <Navbar />
      <main id="konten-utama" tabIndex={-1} className="outline-none">
        <OpeningSentence />
        <FeaturedWork />
        <WorkArchive />
        <ContactSheetGallery />
        <GardenNotes />
        <ListeningRoom />
        <ExperienceLedger />
        <AboutColophon />
      </main>
      <Footer />
    </>
  );
}
