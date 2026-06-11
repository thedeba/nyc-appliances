import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

const resourceMap: Record<string, string> = {
  services: 'services.json',
  boroughs: 'boroughs.json',
  brands: 'brands.json',
  blog: 'blog.json',
};

function getFilePath(resource: string): string | null {
  const fileName = resourceMap[resource];
  if (!fileName) return null;
  return path.join(process.cwd(), 'data', fileName);
}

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
  const filePath = getFilePath(resource);
  if (!filePath) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  }

  try {
    const updatedItem = await req.json();
    const currentData: Array<Record<string, unknown>> = JSON.parse(readFileSync(filePath, 'utf-8'));

    const index = currentData.findIndex((item) => item.slug === slug);
    if (index === -1) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    currentData[index] = updatedItem;
    writeFileSync(filePath, JSON.stringify(currentData, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to update item' }, { status: 500 });
  }
}

// DELETE — remove an item by slug
export async function DELETE(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource, slug } = await params;
  const filePath = getFilePath(resource);
  if (!filePath) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  }

  try {
    const currentData: Array<Record<string, unknown>> = JSON.parse(readFileSync(filePath, 'utf-8'));
    const filtered = currentData.filter((item) => item.slug !== slug);

    if (filtered.length === currentData.length) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    writeFileSync(filePath, JSON.stringify(filtered, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete item' }, { status: 500 });
  }
}
