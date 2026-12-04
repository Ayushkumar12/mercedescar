// src/app/sitemap.js

import { dbService } from '@/services/dbService';

const SITE_URL = 'https://www.mercedesgaragedubai.com';

const ID_REGEX = /^[a-zA-Z0-9_-]+$/;

// Static website pages
const staticRoutes = [
  ['/', 1.0, 'weekly'],
  ['/services', 0.95, 'weekly'],
  ['/about-us', 0.7, 'monthly'],
  ['/gallery', 0.7, 'monthly'],
  ['/blogs', 0.8, 'weekly'],
  ['/contact-us', 0.8, 'monthly'],
  ['/testimonials', 0.7, 'monthly'],
  ['/work-process', 0.7, 'monthly'],
  ['/faqs', 0.7, 'monthly'],
  ['/case', 0.7, 'weekly'],
  ['/models', 0.8, 'weekly'],

  // Car Classes
  ['/car-class/all', 0.8, 'weekly'],
  ['/car-class/a-class', 0.8, 'monthly'],
  ['/car-class/c-class', 0.9, 'weekly'],
  ['/car-class/e-class', 0.9, 'weekly'],
  ['/car-class/s-class', 0.9, 'weekly'],
  ['/car-class/g-class', 0.9, 'weekly'],
  ['/car-class/amg', 0.9, 'weekly'],
  ['/car-class/glc-class', 0.8, 'monthly'],
  ['/car-class/gle-class', 0.8, 'monthly'],
  ['/car-class/gls-class', 0.8, 'monthly'],
  ['/car-class/amg-series', 0.8, 'monthly'],
  ['/car-class/maybach', 0.8, 'monthly'],

  // Body Kits
  ['/body-kits/amg-body-kits', 0.9, 'weekly'],
  ['/body-kits/mercedes-facelift', 0.9, 'weekly'],
  ['/body-kits/custom-upgrades', 0.9, 'weekly'],

  // Legal Pages
  ['/privacy-policy', 0.3, 'yearly'],
  ['/terms-of-service', 0.3, 'yearly'],
  ['/cookie-policy', 0.3, 'yearly'],
];

function getValidId(item) {
  const id = String(item?.id || '').trim();

  if (!id || !ID_REGEX.test(id)) {
    return null;
  }

  return id;
}

function normalizeDate(value) {
  if (!value) return undefined;

  const date =
    typeof value?.toDate === 'function'
      ? value.toDate()
      : new Date(value);

  return Number.isNaN(date.getTime()) ? undefined : date;
}

async function safeGetAll(collectionName) {
  try {
    const result = await dbService.getAll(collectionName);

    return result?.success && Array.isArray(result.data)
      ? result.data
      : [];
  } catch (error) {
    console.error(`Sitemap error (${collectionName}):`, error);
    return [];
  }
}

export default async function sitemap() {
  const routes = new Map();

  // Static routes
  for (const [route, priority, changeFrequency] of staticRoutes) {
    routes.set(route, {
      url: `${SITE_URL}${route}`,
      changeFrequency,
      priority,
    });
  }

  // Fetch dynamic data
  const [blogs, services] = await Promise.all([
    safeGetAll('blogs'),
    safeGetAll('services'),
  ]);

  // Dynamic blog pages
  for (const blog of blogs) {
    if (blog?.status && blog.status !== 'published') continue;

    const id = getValidId(blog);
    if (!id) continue;

    const route = `/blogs/${id}`;

    routes.set(route, {
      url: `${SITE_URL}${route}`,
      lastModified: normalizeDate(
        blog.updatedAt || blog.createdAt
      ),
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  }

  // Dynamic service pages
  for (const service of services) {
    if (service?.status && service.status !== 'published') continue;

    const id = getValidId(service);
    if (!id) continue;

    const route = `/services/${id}`;

    routes.set(route, {
      url: `${SITE_URL}${route}`,
      lastModified: normalizeDate(
        service.updatedAt || service.createdAt
      ),
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  }

  return Array.from(routes.values());
}