import React from "react";
import { AboutUsSection } from "./AboutUsSection";
import { BrandLegendSection } from "./BrandLegendSection";
import { CareersSection } from "./CareersSection";
import { DirectionsSection } from "./DirectionsSection";
import { EventsSection } from "./EventsSection";
import { GallerySection } from "./GallerySection";
import { MenuHighlightsSection } from "./MenuHighlightsSection";
import { NewsletterSection } from "./NewsletterSection";
import { QuickInfoSection } from "./QuickInfoSection";
import { VenueSpacesSection } from "./VenueSpacesSection";
import { VisitReservationSection } from "./VisitReservationSection";
import { WelcomeHeroSection } from "./WelcomeHeroSection";

export const InicioElSaltoDel = () => {
  return (
    <div className="flex flex-col items-start relative bg-[#f6f3ed] min-h-screen w-full">
      <main className="self-stretch w-full">
        <WelcomeHeroSection />
        <QuickInfoSection />
        <AboutUsSection />
        <MenuHighlightsSection />
        <VenueSpacesSection />
        <VisitReservationSection />
        <EventsSection />
        <BrandLegendSection />
        <GallerySection />
        <NewsletterSection />
        <DirectionsSection />
        <CareersSection />
      </main>
    </div>
  );
};

export default InicioElSaltoDel;
