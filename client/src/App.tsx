import SEO from "./components/SEO";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import FeatureGrid from "./components/FeatureGrid";
import Footer from "./components/Footer";
import SkipToContent from "./components/SkipToContent";
import BackToTop from "./components/BackToTop";
import { useState, useEffect, lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
const Gallery = lazy(() => import("./components/Gallery"));
const FAQ = lazy(() => import("./components/FAQ"));
const Stats = lazy(() => import("./components/Stats"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const TreatmentModal = lazy(() => import("./components/TreatmentModal"));
const BookingModal = lazy(() => import("./components/BookingModal"));
const DownloadButton = lazy(() => import("./components/DownloadButton"));
import WhatsAppButton from "./components/WhatsAppButton";
import ScrollProgress from "./components/ScrollProgress";
import WinterAtmosphere from "./components/WinterAtmosphere";
import type { Feature } from "./types/content";
import { site } from "./data/content";
import { buildGoogleMapsLink, sanitizeTelHref } from "./utils/format";
import { fadeUp, staggerContainer } from "./utils/variants";

export default function App() {
  const {
    hero,
    branding,
    navigation,
    featuresIntro,
    features,
    cta: { title: ctaTitle, text: ctaText, contact },
    footer,
    gallery,
    whatsapp,
    faq,
    stats,
    testimonials
  } = site;

  const [selectedTreatment, setSelectedTreatment] = useState<Feature | null>(null);
  const [isBookingOpen, setBookingOpen] = useState(false);
  const [preferredTreatment, setPreferredTreatment] = useState<string | undefined>(undefined);

  const openBooking = (treatment?: Feature | null) => {
    setPreferredTreatment(treatment?.title);
    setBookingOpen(true);
  };

  const location = useLocation();

  // Support SEO-friendly section paths like /treatments, /gallery, /reviews, /faq, /contact
  useEffect(() => {
    const slug = location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
    const sectionMap: Record<string, string> = {
      wellness: "wellness",
      treatments: "treatments",
      gallery: "gallery",
      reviews: "reviews",
      faq: "faq",
      contact: "book",
      book: "book"
    };
    const targetId = sectionMap[slug];
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }, [location.pathname]);

  // Structured Data for LocalBusiness (DaySpa / HealthAndBeautyBusiness)
  const businessStructuredData = {
    "@context": "https://schema.org",
    "@type": ["DaySpa", "HealthAndBeautyBusiness"],
    "name": "OLU Ayurveda Beach Resort & Spa",
    "alternateName": ["OLU Spa", "oluspa.com", "OLU Ayurveda Beach Villa"],
    "description": site.meta.description,
    "url": `${site.meta.url}/`,
    "logo": `${site.meta.url}${site.branding.primaryLogo}`,
    "image": `${site.meta.url}${site.meta.ogImage}`,
    "telephone": contact.phone,
    "email": contact.email,
    "hasMap": buildGoogleMapsLink(contact.address),
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "#810/15, Maradana Road, Thalaramba, Kaburugamuwa",
      "addressLocality": "Mirissa",
      "addressRegion": "Matara, Southern Province",
      "addressCountry": "LK"
    },
    "areaServed": [
      { "@type": "City", "name": "Mirissa" },
      { "@type": "City", "name": "Matara" },
      { "@type": "City", "name": "Weligama" },
      { "@type": "City", "name": "Polhena" },
      { "@type": "AdministrativeArea", "name": "Southern Province" }
    ],
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "5.9456",
      "longitude": "80.4525"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday"
        ],
        "opens": "08:00",
        "closes": "21:00"
      }
    ],
    "priceRange": "$$",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Ayurveda Treatments",
      "itemListElement": features.map((feature, index) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": feature.title,
          "description": feature.description,
          "provider": {
            "@type": "HealthAndBeautyBusiness",
            "name": "OLU Ayurveda Beach Resort"
          }
        },
        "position": index + 1
      }))
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": stats?.items.find(s => s.label.includes("Guests"))?.number || 1250
    },
    "sameAs": [
      "https://www.tripadvisor.com/Hotel_Review-g1407334-d23322057-Reviews-Olu_Ayurveda_Beach_Resort-Mirissa_Southern_Province.html",
      "https://www.agoda.com/olu-ayurveda-beach-resort/hotel/mirissa-lk.html"
    ]
  };

  // FAQ Structured Data
  const faqStructuredData = faq && faq.items.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faq.items.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.answer
      }
    }))
  } : null;

  return (
    <>
      <SEO
        title={site.meta.title}
        description={site.meta.description}
        keywords={site.meta.keywords}
        image={site.meta.ogImage}
        imageAlt="OLU Ayurveda Beach Resort & Spa serene beachside sanctuary in Mirissa, Matara, Sri Lanka"
        url={site.meta.url}
        type="website"
        structuredData={[businessStructuredData, ...(faqStructuredData ? [faqStructuredData] : [])]}
        twitterHandle={site.meta.twitterHandle}
        siteName={site.meta.siteName}
        locale={site.meta.locale}
        author={site.meta.author}
      />

      <div>
        <WinterAtmosphere />
        <ScrollProgress />
        <SkipToContent />
        <Navbar branding={branding} navigation={navigation} onCtaClick={() => openBooking()} />
        <main id="top" tabIndex={-1} className="focus:outline-none">
        <Hero {...hero} onPrimaryAction={() => openBooking()} />

        <Section title="Wellness at a Glance" id="wellness" leaf>
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <p className="text-olu-body leading-relaxed text-base sm:text-lg lg:text-xl">
              {featuresIntro}
            </p>
            <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-olu-gold/40 bg-olu-cream px-4 py-2 text-xs sm:text-sm text-olu-ink shadow-sm">
              <svg className="h-3.5 w-3.5 text-olu-gold flex-shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2l2.1 5.6 5.9.5-4.5 3.9 1.4 5.8L12 14.7 7.1 17.8l1.4-5.8L4 8.1l5.9-.5L12 2z" />
              </svg>
              <span>
                <strong className="font-semibold text-olu-green">Winter Season Welcome:</strong> Warm herbal oils, restorative Shirodhara &amp; peaceful coastal sessions daily 8:00 AM – 9:00 PM.
              </span>
            </div>
          </div>
        </Section>

        <Suspense fallback={<div className="h-48 animate-pulse bg-olu-beige/30 rounded-3xl mx-4" />}>
          {stats && stats.items.length > 0 && (
            <Section title="Why Choose Us" id="stats" leaf>
              <Stats stats={stats.items} />
            </Section>
          )}
        </Suspense>

        <Section title="Our Treatments & Packages" subdued id="treatments" leaf>
          <div className="mb-8 sm:mb-10 flex items-center justify-center">
            <Suspense fallback={<div className="h-10 w-48 animate-pulse bg-olu-beige/30 rounded-full mx-auto" />}>
              <DownloadButton treatments={features} contactInfo={contact} />
            </Suspense>
          </div>
          <FeatureGrid
            items={features}
            onItemClick={(item) => setSelectedTreatment(item)}
          />
        </Section>

        <Suspense fallback={<div className="h-80 animate-pulse bg-olu-beige/30 rounded-3xl mx-4" />}>
          {gallery && gallery.images.length > 0 && (
            <Section title="Gallery" id="gallery" subdued leaf>
              <Gallery images={gallery.images} />
            </Section>
          )}
        </Suspense>

        <Suspense fallback={<div className="h-64 animate-pulse bg-olu-beige/30 rounded-3xl mx-4" />}>
          {testimonials && testimonials.items.length > 0 && (
            <Section title="Guest Experiences" id="reviews" leaf>
              <Testimonials testimonials={testimonials.items} />
            </Section>
          )}
        </Suspense>

        <Suspense fallback={<div className="h-64 animate-pulse bg-olu-beige/30 rounded-3xl mx-4" />}>
          {faq && faq.items.length > 0 && (
            <Section title="Frequently Asked Questions" id="faq" leaf>
              <FAQ faqs={faq.items} />
            </Section>
          )}
        </Suspense>

        <Section title={ctaTitle} id="book" leaf>
          <div className="grid gap-6 md:gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)] items-start">
            <div className="space-y-4 text-olu-body">
              <p className="text-base sm:text-lg leading-relaxed">{ctaText}</p>
              <dl className="space-y-3 text-sm sm:text-base">
                {[
                  {
                    label: "Phone",
                    value: contact.phone,
                    href: `tel:${sanitizeTelHref(contact.phone)}`
                  },
                  {
                    label: "Email",
                    value: contact.email,
                    href: `mailto:${contact.email}`
                  },
                  {
                    label: "Address",
                    value: contact.address,
                    href: buildGoogleMapsLink(contact.address),
                    external: true
                  },
                  contact.hours ? { label: "Hours", value: contact.hours } : null
                ]
                  .filter(Boolean)
                  .map((item) => (
                  <div key={item?.label} className="rounded-xl bg-olu-cream/70 border border-olu-beige/80 px-4 py-3">
                    <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-olu-gold">{item?.label}</dt>
                    <dd className="mt-0.5 text-olu-ink">
                      {item?.href ? (
                        <a
                          className="text-olu-green font-medium hover:text-olu-green700 transition-colors duration-200 break-words"
                          href={item.href}
                          target={item?.external ? "_blank" : undefined}
                          rel={item?.external ? "noreferrer" : undefined}
                          aria-label={`${item.label} ${item.value}`}
                        >
                          {item.value}
                        </a>
                      ) : (
                        item?.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="bg-white rounded-3xl border border-olu-beige p-6 sm:p-8 shadow-soft">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-olu-gold mb-2">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                </svg>
                Festive Season Bookings Open
              </span>
              <h3 className="text-xl sm:text-2xl font-bold font-serifDisplay text-olu-ink mb-2">
                Instant WhatsApp Reservation
              </h3>
              <p className="text-sm sm:text-base text-olu-body leading-relaxed">
                Prefer a personal touch? Call us directly, send an email, or reserve instantly and our team will confirm your preferred schedule.
              </p>
              <button
                type="button"
                onClick={() => openBooking()}
                className="mt-5 w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-olu-green px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all duration-200 hover:bg-olu-green700 hover:shadow-lg active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-olu-green"
              >
                <span>Reserve via WhatsApp</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
          </div>
        </Section>
      </main>

        <Footer
          branding={branding}
          contact={contact}
          footer={footer}
          navLinks={navigation.links}
          onBookClick={() => openBooking()}
        />
        <BackToTop />
        {whatsapp && <WhatsAppButton phone={whatsapp.phone} message={whatsapp.message} />}
        <Suspense fallback={null}>
          <TreatmentModal
            treatment={selectedTreatment}
            isOpen={!!selectedTreatment}
            onClose={() => setSelectedTreatment(null)}
            onBook={(treatment) => openBooking(treatment)}
          />
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setBookingOpen(false)}
            treatments={features}
            defaultTreatment={preferredTreatment}
            whatsappPhone={whatsapp.phone}
          />
        </Suspense>
      </div>
    </>
  );
}

