import { Pool } from 'pg';
import { ServiceData, BoroughData, BrandData, BlogPost, FAQItem, BusinessSettings } from '@/types';

// Parse database URL, trimming any potential quotes or whitespace
let connectionString = process.env.DATABASE_STRING;
if (connectionString) {
  connectionString = connectionString.trim().replace(/^['"]|['"]$/g, '');
}

export const pool = new Pool({
  connectionString,
  ssl: connectionString?.includes('sslmode=require') || connectionString?.includes('neon.tech')
    ? { rejectUnauthorized: false }
    : false,
});

// Helper to run query
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function query<T = any>(text: string, params?: any[]): Promise<T[]> {
  const client = await pool.connect();
  try {
    const res = await client.query(text, params);
    return res.rows;
  } finally {
    client.release();
  }
}

// -------------------------------------------------------------
// Admin Credentials
// -------------------------------------------------------------
export async function getAdminCredentials() {
  const rows = await query('SELECT password, token_secret FROM admin WHERE id = 1');
  return rows[0] || null;
}

export async function updateAdminPassword(password: string): Promise<boolean> {
  await query(
    'UPDATE admin SET password = $1 WHERE id = 1',
    [password]
  );
  return true;
}

// -------------------------------------------------------------
// Business Settings
// -------------------------------------------------------------
export async function getBusiness(): Promise<BusinessSettings | null> {
  const rows = await query('SELECT * FROM business WHERE id = 1');
  const row = rows[0];
  if (!row) return null;
  return {
    name: row.name,
    phone: row.phone,
    phoneLink: row.phone_link,
    email: row.email,
    streetAddress: row.street_address,
    addressLocality: row.address_locality,
    addressRegion: row.address_region,
    postalCode: row.postal_code,
    priceRange: row.price_range,
    latitude: row.latitude,
    longitude: row.longitude,
  };
}

export async function updateBusiness(settings: BusinessSettings): Promise<boolean> {
  await query(
    `INSERT INTO business (
      id, name, phone, phone_link, email, street_address, 
      address_locality, address_region, postal_code, price_range, latitude, longitude
    ) VALUES (
      1, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11
    ) ON CONFLICT (id) DO UPDATE SET
      name = EXCLUDED.name,
      phone = EXCLUDED.phone,
      phone_link = EXCLUDED.phone_link,
      email = EXCLUDED.email,
      street_address = EXCLUDED.street_address,
      address_locality = EXCLUDED.address_locality,
      address_region = EXCLUDED.address_region,
      postal_code = EXCLUDED.postal_code,
      price_range = EXCLUDED.price_range,
      latitude = EXCLUDED.latitude,
      longitude = EXCLUDED.longitude`,
    [
      settings.name,
      settings.phone,
      settings.phoneLink,
      settings.email,
      settings.streetAddress,
      settings.addressLocality,
      settings.addressRegion,
      settings.postalCode,
      settings.priceRange,
      settings.latitude,
      settings.longitude,
    ]
  );
  return true;
}

// -------------------------------------------------------------
// FAQs
// -------------------------------------------------------------
export async function getFAQs(): Promise<FAQItem[]> {
  const rows = await query('SELECT question, answer FROM faqs ORDER BY sort_order ASC, id ASC');
  return rows.map((r) => ({
    question: r.question,
    answer: r.answer,
  }));
}

export async function setFAQs(faqs: FAQItem[]): Promise<boolean> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query('DELETE FROM faqs');
    for (let i = 0; i < faqs.length; i++) {
      const faq = faqs[i];
      await client.query(
        'INSERT INTO faqs (question, answer, sort_order) VALUES ($1, $2, $3)',
        [faq.question, faq.answer, i]
      );
    }
    await client.query('COMMIT');
    return true;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

// -------------------------------------------------------------
// Services
// -------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapService(row: any): ServiceData {
  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    description: row.description,
    iconName: row.icon_name,
    image: row.image || undefined,
    color: row.color || undefined,
    tagline: row.tagline,
    longDescription: row.long_description,
    commonProblems: Array.isArray(row.common_problems) ? row.common_problems : JSON.parse(row.common_problems || '[]'),
    benefits: Array.isArray(row.benefits) ? row.benefits : JSON.parse(row.benefits || '[]'),
    faqs: Array.isArray(row.faqs) ? row.faqs : JSON.parse(row.faqs || '[]'),
  };
}

export async function getServices(): Promise<ServiceData[]> {
  const rows = await query('SELECT * FROM services ORDER BY slug ASC');
  return rows.map(mapService);
}

export async function getServiceBySlug(slug: string): Promise<ServiceData | null> {
  const rows = await query('SELECT * FROM services WHERE slug = $1', [slug]);
  return rows[0] ? mapService(rows[0]) : null;
}

export async function upsertService(service: ServiceData): Promise<boolean> {
  await query(
    `INSERT INTO services (
      slug, name, title, description, icon_name, image, color, tagline, long_description, common_problems, benefits, faqs
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb, $12::jsonb
    ) ON CONFLICT (slug) DO UPDATE SET
      name = EXCLUDED.name,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      icon_name = EXCLUDED.icon_name,
      image = EXCLUDED.image,
      color = EXCLUDED.color,
      tagline = EXCLUDED.tagline,
      long_description = EXCLUDED.long_description,
      common_problems = EXCLUDED.common_problems,
      benefits = EXCLUDED.benefits,
      faqs = EXCLUDED.faqs`,
    [
      service.slug,
      service.name,
      service.title,
      service.description,
      service.iconName,
      service.image || null,
      service.color || null,
      service.tagline,
      service.longDescription,
      JSON.stringify(service.commonProblems),
      JSON.stringify(service.benefits),
      JSON.stringify(service.faqs),
    ]
  );
  return true;
}

export async function deleteService(slug: string): Promise<boolean> {
  await query('DELETE FROM services WHERE slug = $1', [slug]);
  return true;
}

// -------------------------------------------------------------
// Boroughs
// -------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapBorough(row: any): BoroughData {
  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    description: row.description,
    tagline: row.tagline,
    image: row.image || undefined,
    longDescription: row.long_description,
    zipCodes: Array.isArray(row.zip_codes) ? row.zip_codes : JSON.parse(row.zip_codes || '[]'),
    localTechName: row.local_tech_name,
    landmarks: Array.isArray(row.landmarks) ? row.landmarks : JSON.parse(row.landmarks || '[]'),
  };
}

export async function getBoroughs(): Promise<BoroughData[]> {
  const rows = await query('SELECT * FROM boroughs ORDER BY slug ASC');
  return rows.map(mapBorough);
}

export async function getBoroughBySlug(slug: string): Promise<BoroughData | null> {
  const rows = await query('SELECT * FROM boroughs WHERE slug = $1', [slug]);
  return rows[0] ? mapBorough(rows[0]) : null;
}

export async function upsertBorough(borough: BoroughData): Promise<boolean> {
  await query(
    `INSERT INTO boroughs (
      slug, name, title, description, tagline, image, long_description, zip_codes, local_tech_name, landmarks
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10::jsonb
    ) ON CONFLICT (slug) DO UPDATE SET
      name = EXCLUDED.name,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      tagline = EXCLUDED.tagline,
      image = EXCLUDED.image,
      long_description = EXCLUDED.long_description,
      zip_codes = EXCLUDED.zip_codes,
      local_tech_name = EXCLUDED.local_tech_name,
      landmarks = EXCLUDED.landmarks`,
    [
      borough.slug,
      borough.name,
      borough.title,
      borough.description,
      borough.tagline,
      borough.image || null,
      borough.longDescription,
      JSON.stringify(borough.zipCodes),
      borough.localTechName,
      JSON.stringify(borough.landmarks),
    ]
  );
  return true;
}

export async function deleteBorough(slug: string): Promise<boolean> {
  await query('DELETE FROM boroughs WHERE slug = $1', [slug]);
  return true;
}

// -------------------------------------------------------------
// Brands
// -------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapBrand(row: any): BrandData {
  return {
    slug: row.slug,
    name: row.name,
    title: row.title,
    description: row.description,
    tagline: row.tagline,
    longDescription: row.long_description,
    commonIssues: Array.isArray(row.common_issues) ? row.common_issues : JSON.parse(row.common_issues || '[]'),
    repairsOffered: Array.isArray(row.repairs_offered) ? row.repairs_offered : JSON.parse(row.repairs_offered || '[]'),
    localExpertName: row.local_expert_name,
  };
}

export async function getBrands(): Promise<BrandData[]> {
  const rows = await query('SELECT * FROM brands ORDER BY slug ASC');
  return rows.map(mapBrand);
}

export async function getBrandBySlug(slug: string): Promise<BrandData | null> {
  const rows = await query('SELECT * FROM brands WHERE slug = $1', [slug]);
  return rows[0] ? mapBrand(rows[0]) : null;
}

export async function upsertBrand(brand: BrandData): Promise<boolean> {
  await query(
    `INSERT INTO brands (
      slug, name, title, description, tagline, long_description, common_issues, repairs_offered, local_expert_name
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb, $9
    ) ON CONFLICT (slug) DO UPDATE SET
      name = EXCLUDED.name,
      title = EXCLUDED.title,
      description = EXCLUDED.description,
      tagline = EXCLUDED.tagline,
      long_description = EXCLUDED.long_description,
      common_issues = EXCLUDED.common_issues,
      repairs_offered = EXCLUDED.repairs_offered,
      local_expert_name = EXCLUDED.local_expert_name`,
    [
      brand.slug,
      brand.name,
      brand.title,
      brand.description,
      brand.tagline,
      brand.longDescription,
      JSON.stringify(brand.commonIssues),
      JSON.stringify(brand.repairsOffered),
      brand.localExpertName,
    ]
  );
  return true;
}

export async function deleteBrand(slug: string): Promise<boolean> {
  await query('DELETE FROM brands WHERE slug = $1', [slug]);
  return true;
}

// -------------------------------------------------------------
// Blog
// -------------------------------------------------------------
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapBlogPost(row: any): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    date: row.date,
    author: row.author,
    category: row.category,
    readTime: row.read_time,
  };
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  const rows = await query('SELECT * FROM blog ORDER BY date DESC, slug ASC');
  return rows.map(mapBlogPost);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const rows = await query('SELECT * FROM blog WHERE slug = $1', [slug]);
  return rows[0] ? mapBlogPost(rows[0]) : null;
}

export async function upsertBlogPost(post: BlogPost): Promise<boolean> {
  await query(
    `INSERT INTO blog (
      slug, title, excerpt, content, date, author, category, read_time
    ) VALUES (
      $1, $2, $3, $4, $5, $6, $7, $8
    ) ON CONFLICT (slug) DO UPDATE SET
      title = EXCLUDED.title,
      excerpt = EXCLUDED.excerpt,
      content = EXCLUDED.content,
      date = EXCLUDED.date,
      author = EXCLUDED.author,
      category = EXCLUDED.category,
      read_time = EXCLUDED.read_time`,
    [
      post.slug,
      post.title,
      post.excerpt,
      post.content,
      post.date,
      post.author,
      post.category,
      post.readTime,
    ]
  );
  return true;
}

export async function deleteBlogPost(slug: string): Promise<boolean> {
  await query('DELETE FROM blog WHERE slug = $1', [slug]);
  return true;
}
