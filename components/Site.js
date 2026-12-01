"use client";

import { CurrencyProvider } from "./CurrencySwitcher";
import { EnquiryProvider, useEnquiry } from "./EnquiryContext";
import Header from "./Header";
import Hero from "./Hero";
import Introduction from "./Introduction";
import ServiceExplorer from "./ServiceExplorer";
import TourPackages from "./TourPackages";
import TeamSection from "./TeamSection";
import ReviewsSection from "./ReviewsSection";
import ArticlesSection from "./ArticlesSection";
import ContactSection from "./ContactSection";
import Footer from "./Footer";
import Motion from "./Motion";

function ContactBridge({ site, services, packages }) {
  const { offering } = useEnquiry();
  return <ContactSection key={offering || "general"} initialOffering={offering} site={site} services={services} packages={packages} />;
}

export default function Site({ services, packages, reviews, articles, site }) {
  return (
    <CurrencyProvider>
      <EnquiryProvider>
        <Header site={site} />
        <Motion />
        <main>
          <Hero site={site} />
          <Introduction site={site} services={services} packages={packages} />
          <ServiceExplorer services={services} />
          <TourPackages packages={packages} />
          <TeamSection team={site.team} />
          <ReviewsSection reviews={reviews} image={site.introImages[3]} />
          <ArticlesSection articles={articles} />
          <ContactBridge site={site} services={services} packages={packages} />
        </main>
        <Footer site={site} />
      </EnquiryProvider>
    </CurrencyProvider>
  );
}
