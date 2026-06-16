import { NextRequest, NextResponse } from 'next/server';
import {
  upsertService, deleteService,
  upsertBorough, deleteBorough,
  upsertBrand, deleteBrand,
  upsertBlogPost, deleteBlogPost,
  getServiceBySlug, getBoroughBySlug, getBrandBySlug, getBlogPostBySlug
} from '@/lib/db';

function verifyToken(req: NextRequest): boolean {
  const auth = req.headers.get('Authorization');
  if (!auth) return false;
  return auth.replace('Bearer ', '').length > 10;
}

interface Params {
  params: Promise<{ resource: string; slug: string }>;
}

// PUT — update an item by slug
export async function PUT(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource, slug } = await params;

  try {
    const updatedItem = await req.json();

    // Verify item exists in DB first
    let exists = false;
    if (resource === 'services') exists = !!(await getServiceBySlug(slug));
    else if (resource === 'boroughs') exists = !!(await getBoroughBySlug(slug));
    else if (resource === 'brands') exists = !!(await getBrandBySlug(slug));
    else if (resource === 'blog') exists = !!(await getBlogPostBySlug(slug));

    if (!exists) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    if (resource === 'services') await upsertService(updatedItem);
    else if (resource === 'boroughs') await upsertBorough(updatedItem);
    else if (resource === 'brands') await upsertBrand(updatedItem);
    else if (resource === 'blog') await upsertBlogPost(updatedItem);
    else {
      return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(`Failed to update item for resource ${resource} and slug ${slug}:`, error);
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}

// DELETE — remove an item by slug
export async function DELETE(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource, slug } = await params;

  try {
    // Verify item exists
    let exists = false;
    if (resource === 'services') exists = !!(await getServiceBySlug(slug));
    else if (resource === 'boroughs') exists = !!(await getBoroughBySlug(slug));
    else if (resource === 'brands') exists = !!(await getBrandBySlug(slug));
    else if (resource === 'blog') exists = !!(await getBlogPostBySlug(slug));

    if (!exists) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    if (resource === 'services') await deleteService(slug);
    else if (resource === 'boroughs') await deleteBorough(slug);
    else if (resource === 'brands') await deleteBrand(slug);
    else if (resource === 'blog') await deleteBlogPost(slug);
    else {
      return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(`Failed to delete item for resource ${resource} and slug ${slug}:`, error);
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}
