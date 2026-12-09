// src/app/services/[id]/page.jsx
import { dbService } from '@/services/dbService';
import { notFound } from 'next/navigation';
import ServiceDetailClient from './ServiceDetailClient';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://www.mercedesgaragedubai.com';
const SITE_NAME = 'Mercedes Garage Dubai';

async function getService(id) {
  try {
    const res = await dbService.getById('services', id);
    return res.success && res.data ? res.data : null;
  } catch (err) {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = await getService(resolvedParams.id);

  if (!service) {
    return { title: 'Service Not Found' };
  }

  const title = service.title
    ? `${service.title} | Mercedes Service Dubai`
    : `Mercedes Service Dubai | ${SITE_NAME}`;

  // ✅ Safely trim to 155 chars — no mid-word cuts
  const rawDesc = service.desc || service.description;
  const description = rawDesc
    ? rawDesc.trim().replace(/\s+/g, ' ').slice(0, 152).replace(/\s+\S*$/, '') + '…'
    : `Professional Mercedes-Benz ${service.title || 'repair'} in Al Quoz, Dubai. Certified technicians and genuine parts at ${SITE_NAME}.`;

  const rawOgImage =
    service.imageUrls?.[0] ||
    service.imageUrl ||
    `${SITE_URL}/images/services/services.avif`;
  const image = rawOgImage.startsWith('http')
    ? rawOgImage
    : `${SITE_URL}${rawOgImage.startsWith('/') ? '' : '/'}${rawOgImage}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}/services/${resolvedParams.id}` },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/services/${resolvedParams.id}`,
      siteName: SITE_NAME,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${service.title} — Mercedes-Benz service in Dubai`,
        },
      ],
      locale: 'en_AE',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    robots: { index: true, follow: true },
  };
}

export default async function Page({ params }) {
  const resolvedParams = await params;
  const service = await getService(resolvedParams.id);

  if (!service) {
    notFound();
  }

  const rawServiceImage = service.imageUrls?.[0] || service.imageUrl;
  const serviceImage = rawServiceImage
    ? rawServiceImage.startsWith('http')
      ? rawServiceImage
      : `${SITE_URL}${rawServiceImage.startsWith('/') ? '' : '/'}${rawServiceImage}`
    : undefined;

  const serviceJsonLd = {
    '@type': 'Service',
    '@id': `${SITE_URL}/services/${resolvedParams.id}#service`,
    name: service.title,
    serviceType: service.title || 'Mercedes-Benz Service & Repair',
    description: service.desc || service.description,
    provider: {
      '@id': `${SITE_URL}/#business`,
    },
    areaServed: [
      { '@type': 'City', name: 'Dubai' },
      { '@type': 'Place', name: 'Al Quoz' },
    ],
    image: serviceImage,
    offers: service.price
      ? {
          '@type': 'Offer',
          price: service.price,
          priceCurrency: 'AED',
        }
      : undefined,
  };

  const breadcrumbJsonLd = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Services',
        item: `${SITE_URL}/services`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: service.title,
        item: `${SITE_URL}/services/${resolvedParams.id}`,
      },
    ],
  };

  const faqJsonLd = {
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Do you use genuine parts for ${service.title || 'this Mercedes service'} in Dubai?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes. Every Mercedes repair and maintenance procedure at our Al Quoz Mercedes workshop uses genuine Mercedes-Benz OEM parts backed by a 12-month parts and labor warranty.',
        },
      },
      {
        '@type': 'Question',
        name: 'Where is your Mercedes garage located in Dubai?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Mercedes Garage Dubai is located at Warehouse #S2, Al Quoz 20C Street, Industrial Area 2, Dubai, open Monday to Saturday from 9:00 AM to 8:00 PM.',
        },
      },
    ],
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
      serviceJsonLd,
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
      <ServiceDetailClient initialService={service} />
    </>
  );
}