import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { ServiceCategoryBrowser } from "@/components/home/ServiceCategoryBrowser";
import { PrimaryJourneys } from "@/components/home/PrimaryJourneys";
import { SignatureTreatments } from "@/components/home/SignatureTreatments";
import { Experience } from "@/components/home/Experience";
import { BridalFeature } from "@/components/home/BridalFeature";
import { OffersMemberships } from "@/components/home/OffersMemberships";
import { LoveWall } from "@/components/home/LoveWall";
import { LocalSection } from "@/components/home/LocalSection";
import { JournalPreview } from "@/components/home/JournalPreview";
import { BookingPanel } from "@/components/home/BookingPanel";

export const metadata: Metadata = {
  title: "Luxury Hair, Skin & Nail Salon in HSR Layout",
  description:
    "Velvet Chair Salon offers personalised hair, skin, nail and grooming services for HSR Layout's residents, professionals and special occasions. Book your appointment today.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ServiceCategoryBrowser />
      <PrimaryJourneys />
      <SignatureTreatments />
      <Experience />
      <BridalFeature />
      <OffersMemberships />
      <LoveWall />
      <LocalSection />
      <JournalPreview />
      <BookingPanel />
    </>
  );
}
