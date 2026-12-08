const CANONICAL_URL = 'https://www.mercedesgaragedubai.com/contact-us';
const SITE_URL = 'https://www.mercedesgaragedubai.com';
const SITE_NAME = 'Mercedes Garage Dubai';

export const metadata = {
  title: {
    absolute: 'Contact Mercedes Garage Dubai | Book Service in Al Quoz',
  },
  description:
    'Book a Mercedes-Benz service or repair appointment in Al Quoz, Dubai. Call +971 56 788 8808, WhatsApp us, or submit an online inquiry.',
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: 'Contact Mercedes Garage Dubai | Book Service in Al Quoz',
    description:
      'Book a Mercedes-Benz service or repair appointment in Al Quoz, Dubai.',
    url: CANONICAL_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: `${SITE_URL}/images/home-page-pic1.avif`,
        width: 1200,
        height: 630,
        alt: 'Contact Mercedes Garage Dubai — Al Quoz Workshop',
      },
    ],
    locale: 'en_AE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Mercedes Garage Dubai | Book Service in Al Quoz',
    description:
      'Book a Mercedes-Benz service or repair appointment in Al Quoz, Dubai.',
    images: [`${SITE_URL}/images/home-page-pic1.avif`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function ContactUsLayout({ children }) {
  return children;
}
