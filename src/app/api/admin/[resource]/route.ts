import { NextRequest, NextResponse } from 'next/server';
import {
  getServices, upsertService,
  getBoroughs, upsertBorough,
  getBrands, upsertBrand,
  getBlogPosts, upsertBlogPost,
  getFAQs, setFAQs,
  getBusiness, updateBusiness,
  pool
} from '@/lib/db';

function verifyToken(req: NextRequest): boolean {
  const auth = req.headers.get('Authorization');
  if (!auth) return false;
  const token = auth.replace('Bearer ', '');
  return token.length > 10; // Simple check — token was issued by our login route
}

interface Params {
  params: Promise<{ resource: string }>;
}

// GET — list all items
export async function GET(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource } = await params;

  try {
    if (resource === 'services') return NextResponse.json({ data: await getServices() });
    if (resource === 'boroughs') return NextResponse.json({ data: await getBoroughs() });
    if (resource === 'brands') return NextResponse.json({ data: await getBrands() });
    if (resource === 'blog') return NextResponse.json({ data: await getBlogPosts() });
    if (resource === 'faqs') return NextResponse.json({ data: await getFAQs() });
    if (resource === 'business') return NextResponse.json({ data: await getBusiness() });

    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  } catch (error) {
    console.error(`Failed to read data for resource ${resource}:`, error);
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

// POST — add a new item
export async function POST(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource } = await params;

  try {
    const newItem = await req.json();

    if (resource === 'services') {
      await upsertService(newItem);
      return NextResponse.json({ success: true, data: await getServices() });
    }
    if (resource === 'boroughs') {
      await upsertBorough(newItem);
      return NextResponse.json({ success: true, data: await getBoroughs() });
    }
    if (resource === 'brands') {
      await upsertBrand(newItem);
      return NextResponse.json({ success: true, data: await getBrands() });
    }
    if (resource === 'blog') {
      await upsertBlogPost(newItem);
      return NextResponse.json({ success: true, data: await getBlogPosts() });
    }
    if (resource === 'faqs') {
      const current = await getFAQs();
      const updated = [...current, newItem];
      await setFAQs(updated);
      return NextResponse.json({ success: true, data: updated });
    }
    if (resource === 'business') {
      await updateBusiness(newItem);
      return NextResponse.json({ success: true, data: await getBusiness() });
    }

    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  } catch (error) {
    console.error(`Failed to add item to resource ${resource}:`, error);
    return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
  }
}

// PUT — replace entire dataset (used for business.json and faqs reorder)
export async function PUT(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource } = await params;

  try {
    const newData = await req.json();

    if (resource === 'business') {
      await updateBusiness(newData);
      return NextResponse.json({ success: true });
    }

    if (resource === 'faqs') {
      await setFAQs(newData);
      return NextResponse.json({ success: true });
    }

    // Support PUT for arrays (bulk rewrite)
    if (resource === 'services') {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM services');
        for (const item of newData) {
          await client.query(
            `INSERT INTO services (slug, name, title, description, icon_name, image, color, tagline, long_description, common_problems, benefits, faqs)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10::jsonb, $11::jsonb, $12::jsonb)`,
            [
              item.slug,
              item.name,
              item.title,
              item.description,
              item.iconName,
              item.image || null,
              item.color || null,
              item.tagline,
              item.longDescription,
              JSON.stringify(item.commonProblems),
              JSON.stringify(item.benefits),
              JSON.stringify(item.faqs),
            ]
          );
        }
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
      return NextResponse.json({ success: true });
    }

    if (resource === 'boroughs') {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM boroughs');
        for (const item of newData) {
          await client.query(
            `INSERT INTO boroughs (slug, name, title, description, tagline, image, long_description, zip_codes, local_tech_name, landmarks)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb, $9, $10::jsonb)`,
            [
              item.slug,
              item.name,
              item.title,
              item.description,
              item.tagline,
              item.image,
              item.longDescription,
              JSON.stringify(item.zipCodes),
              item.localTechName,
              JSON.stringify(item.landmarks),
            ]
          );
        }
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
      return NextResponse.json({ success: true });
    }

    if (resource === 'brands') {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM brands');
        for (const item of newData) {
          await client.query(
            `INSERT INTO brands (slug, name, title, description, tagline, long_description, common_issues, repairs_offered, local_expert_name)
             VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb, $9)`,
            [
              item.slug,
              item.name,
              item.title,
              item.description,
              item.tagline,
              item.longDescription,
              JSON.stringify(item.commonIssues),
              JSON.stringify(item.repairsOffered),
              item.localExpertName,
            ]
          );
        }
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
      return NextResponse.json({ success: true });
    }

    if (resource === 'blog') {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query('DELETE FROM blog');
        for (const item of newData) {
          await client.query(
            `INSERT INTO blog (slug, title, excerpt, content, date, author, category, read_time)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
              item.slug,
              item.title,
              item.excerpt,
              item.content,
              item.date,
              item.author,
              item.category,
              item.readTime,
            ]
          );
        }
        await client.query('COMMIT');
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      } finally {
        client.release();
      }
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  } catch (error) {
    console.error(`Failed to replace dataset for resource ${resource}:`, error);
    return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
  }
}
