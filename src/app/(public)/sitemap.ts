import { MetadataRoute } from 'next';
import servicesRaw from '@data/services.json';
import boroughsRaw from '@data/boroughs.json';
import brandsRaw from '@data/brands.json';
import blogPostsRaw from '@data/blog.json';
import { BlogPost, ServiceData, BoroughData, BrandData } from '@/types';

const services = servicesRaw as ServiceData[];
const boroughs = boroughsRaw as BoroughData[];
const brands = brandsRaw as BrandData[];
const blogPosts = blogPostsRaw as BlogPost[];

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://emergencyappliancerepairnyc.com';

  // 1. Static Routes
  const staticRoutes = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.3,
    },
  ];

  // 2. Service Routes
  const serviceRoutes = services.map((svc) => ({
    url: `${baseUrl}/services/${svc.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // 3. Borough Routes
  const boroughRoutes = boroughs.map((boro) => ({
    url: `${baseUrl}/boroughs/${boro.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  // 4. Brand Routes
  const brandRoutes = brands.map((br) => ({
    url: `${baseUrl}/brands/${br.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  // 5. Blog Post Routes
  const blogRoutes = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...serviceRoutes,
    ...boroughRoutes,
    ...brandRoutes,
    ...blogRoutes,
  ];
}
