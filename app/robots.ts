import { MetadataRoute } from 'next'

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'https://edux.com'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/application/apply', '/tracks/', '/vr/gallery', '/login', '/register', '/privacy', '/terms', '/about', '/contact'],
        disallow: ['/admin/', '/student/', '/api/', '/reset-password/'],
      },
    ],
    sitemap: `${BASE_URL}/sitemap.xml`,
  }
}
