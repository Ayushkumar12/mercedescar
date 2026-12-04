// src/app/blogs/layout.jsx

const SITE_URL = 'https://www.mercedesgaragedubai.com';

export const metadata = {
  title: 'Mercedes-Benz Blogs & Guides | Mercedes Garage Dubai',

  description:
    'Read expert Mercedes-Benz repair, maintenance and modification guides from our Al Quoz, Dubai workshop. Explore diagnostics, servicing and AMG upgrades.',

  alternates: {
    canonical: `${SITE_URL}/blogs`,
  },

  openGraph: {
    title: 'Mercedes-Benz Blogs & Guides in Dubai',
    description:
      'Expert Mercedes-Benz repair, maintenance and modification guides from our Dubai workshop.',
    url: `${SITE_URL}/blogs`,
    siteName: 'Mercedes Garage Dubai',
    locale: 'en_AE',
    type: 'website',
  },

  twitter: {
    card: 'summary',
    title: 'Mercedes-Benz Blogs & Guides in Dubai',
    description:
      'Expert Mercedes-Benz repair, maintenance and modification guides from our Dubai workshop.',
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function BlogsLayout({ children }) {
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',

    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Blogs',
        item: `${SITE_URL}/blogs`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd),
        }}
      />

      {children}
    </>
  );
}