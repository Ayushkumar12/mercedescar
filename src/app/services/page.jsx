// src/app/services/page.jsx
import Link from 'next/link';
import Header from '@/components/layout/Header';
import HeroSection from './components/HeroSection';
import ServiceGrid from './components/ServiceGrid';
import CTASection from './components/CTASection';
import Footer from '@/components/layout/Footer';
import { Suspense } from 'react';
import { unstable_cache } from 'next/cache';
import { dbService } from '@/services/dbService';
import './services.css';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercedesgaragedubai.com';
const SITE_NAME = 'Mercedes Garage Dubai';

// ✅ PDF-mapped SEO Metadata - Fixed lengths (Title < 60, Desc < 155)
export const metadata = {
  title: 'Mercedes Services Dubai | Repair & Maintenance', // 47 chars
  description: 'Mercedes repair, diagnostics and maintenance in Al Quoz, Dubai. Engine, brake, transmission, AC and electrical service by certified specialists.', // 146 chars
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: {
    title: 'Mercedes Services Dubai | Repair & Maintenance',
    description: 'Mercedes repair, diagnostics and maintenance in Al Quoz, Dubai by certified specialists.',
    url: `${SITE_URL}/services`,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/images/services/services.avif`,
        width: 1200,
        height: 630,
        alt: 'Mercedes Services Dubai — Repair & Maintenance at Al Quoz Workshop',
      },
    ],
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mercedes Services Dubai | Repair & Maintenance',
    description: 'Mercedes repair, diagnostics and maintenance in Al Quoz, Dubai.',
    images: [`${SITE_URL}/images/services/services.avif`],
  },
  robots: { index: true, follow: true },
};

const getCachedServices = unstable_cache(
  async () => {
    const res = await dbService.getAll('services');
    return res.success && res.data ? res.data : [];
  },
  ['services-page-cache'],
  { revalidate: 60, tags: ['services'] }
);

const faqs = [
  {
    q: 'What Mercedes services do you offer in Dubai?',
    a: 'We offer routine Mercedes maintenance, engine diagnostics, brake service, transmission repair, AC repair, electrical repair, AMG body kits, facelift conversions and custom upgrades in Al Quoz, Dubai.',
  },
  {
    q: 'Do you service all Mercedes-Benz models?',
    a: 'Yes. We service the full Mercedes range including C-Class, E-Class, S-Class, G-Class, GLC, GLE, GLS and AMG models such as G63, C63 and E63.',
  },
  {
    q: 'Where is your Mercedes workshop located?',
    a: 'Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai, UAE. Open Monday to Saturday, 9am to 8pm.',
  },
  {
    q: 'Can I book a Mercedes service online?',
    a: 'Yes. Book online through this page or call +971 56 788 8808 to schedule your Mercedes service in Al Quoz.',
  },
];

export default async function ServicesPage() {
  const initialServices = await getCachedServices();

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mercedes Services Dubai',
    description: 'Comprehensive Mercedes-Benz repair and maintenance services in Al Quoz, Dubai.',
    itemListElement: initialServices.slice(0, 20).map((service, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: service.title,
      url: `${SITE_URL}/services/${service.id}`,
    })),
  };

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Mercedes-Benz Repair and Maintenance',
    provider: {
      '@type': 'AutoRepair',
      '@id': `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      telephone: '+971567888808',
    },
    areaServed: [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'Place', name: 'Al Quoz' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Mercedes Services',
      itemListElement: [
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes Engine Repair' } },
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes Transmission Repair' } },
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes Brake Service' } },
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes AC Repair' } },
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes Diagnostics' } },
        { '@type': 'Offer', price: '', priceCurrency: 'AED', itemOffered: { '@type': 'Service', name: 'Mercedes Electrical Repair' } },
      ],
    },
  };

  const breadcrumbJsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_URL}/services` },
    ],
  };

  const faqJsonLd = {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AutoRepair',
        '@id': `${SITE_URL}/#business`,
        name: SITE_NAME,
        alternateName: 'German Auto Expert',
        url: SITE_URL,
        telephone: '+971567888808',
        email: 'info@mercedesgaragedubai.com',
        image: `${SITE_URL}/images/logo.avif`,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Warehouse #S2, Al Quoz 20C Street Industrial Area 2',
          addressLocality: 'Dubai',
          addressRegion: 'Dubai',
          addressCountry: 'AE',
        },
        geo: { '@type': 'GeoCoordinates', latitude: 25.1321, longitude: 55.2352 },
        openingHoursSpecification: {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '09:00',
          closes: '20:00',
        },
      },
      { ...itemListJsonLd, '@context': undefined },
      { ...serviceJsonLd, '@context': undefined },
      breadcrumbJsonLd,
      faqJsonLd,
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <Header />
      <main>
        <HeroSection />

        <div id="routine-maintenance" aria-hidden="true" />
        <div id="brake-repair" aria-hidden="true" />
        <div id="transmission-repair" aria-hidden="true" />

        <Suspense
          fallback={
            <div className="d-flex justify-content-center align-items-center py-5" style={{ minHeight: '400px' }}>
              <div className="spinner-border text-danger" role="status">
                <span className="visually-hidden">Loading services...</span>
              </div>
            </div>
          }
        >
          <ServiceGrid initialServices={initialServices} />
        </Suspense>

        <section className="py-5 bg-white border-top" id="specialist-overview">
          <div className="container">
            <div className="row g-4 align-items-start">
              <div className="col-lg-7">
                <span className="badge bg-danger bg-opacity-10 text-danger fw-bold mb-2">
                  AL QUOZ SPECIALISTS
                </span>
                <h2 className="fw-bold text-dark mb-3">
                  Trusted Mercedes Garage &amp; Specialist Workshop in Dubai
                </h2>
                <p className="text-secondary mb-3" style={{ lineHeight: 1.75 }}>
                  As a dedicated Mercedes garage and independent Mercedes workshop in Al Quoz Industrial Area 2, every Mercedes repair, scheduled Mercedes service, and preventive Mercedes maintenance job is handled exclusively by a certified Mercedes specialist, master Mercedes mechanic, and factory-trained Mercedes technician.
                </p>
                <p className="text-secondary mb-0" style={{ lineHeight: 1.75 }}>
                  From dealer-level XENTRY diagnostics with online SCN coding to AIRMATIC suspension, 7G/9G-Tronic transmission rebuilds, and Dubai summer AC repair, we back all workmanship and genuine OEM parts with a 12-month warranty.
                </p>
              </div>
              <div className="col-lg-5">
                <div className="p-4 rounded-4 bg-light border h-100">
                  <h3 className="fw-bold text-dark fs-5 mb-3">
                    Explore Car Classes &amp; Custom Upgrades
                  </h3>
                  <div className="d-flex flex-wrap gap-2">
                    <Link href="/car-class/all" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold">All Mercedes Classes</Link>
                    <Link href="/car-class/g-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold">G-Class Service</Link>
                    <Link href="/car-class/s-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold">S-Class Service</Link>
                    <Link href="/car-class/c-class" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold">C-Class Service</Link>
                    <Link href="/car-class/amg" className="btn btn-outline-dark btn-sm rounded-pill px-3 fw-semibold">AMG Performance</Link>
                    <Link href="/body-kits/amg-body-kits" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-semibold">AMG Body Kits</Link>
                    <Link href="/body-kits/mercedes-facelift" className="btn btn-outline-danger btn-sm rounded-pill px-3 fw-semibold">Facelift Conversions</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-5 bg-white border-top" id="services-faq">
          <div className="container">
            <h2 className="fw-bold text-dark mb-4">Frequently Asked Questions About Mercedes Services in Dubai</h2>
            {faqs.map((f, i) => (
              <details key={i} className="mb-3 p-3 border rounded-3 bg-light">
                <summary className="fw-bold" style={{ cursor: 'pointer' }}>{f.q}</summary>
                <p className="mt-2 mb-0 text-secondary">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}