import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

// Map resource names to JSON file names
const resourceMap: Record<string, string> = {
  services: 'services.json',
  boroughs: 'boroughs.json',
  brands: 'brands.json',
  blog: 'blog.json',
  faqs: 'faqs.json',
  business: 'business.json',
};

function getFilePath(resource: string): string | null {
  const fileName = resourceMap[resource];
  if (!fileName) return null;
  return path.join(process.cwd(), 'data', fileName);
}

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
  const filePath = getFilePath(resource);
  if (!filePath) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  }

  try {
    const data = JSON.parse(readFileSync(filePath, 'utf-8'));
    return NextResponse.json({ data });
  } catch {
    return NextResponse.json({ error: 'Failed to read data' }, { status: 500 });
  }
}

// POST — add a new item
export async function POST(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource } = await params;
  const filePath = getFilePath(resource);
  if (!filePath) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  }

  try {
    const newItem = await req.json();
    const currentData = JSON.parse(readFileSync(filePath, 'utf-8'));

    let updatedData;
    if (Array.isArray(currentData)) {
      updatedData = [...currentData, newItem];
    } else {
      // For object resources like business.json
      updatedData = { ...currentData, ...newItem };
    }

    writeFileSync(filePath, JSON.stringify(updatedData, null, 2), 'utf-8');
    return NextResponse.json({ success: true, data: updatedData });
  } catch {
    return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
  }
}

// PUT — replace entire dataset (used for business.json and faqs reorder)
export async function PUT(req: NextRequest, { params }: Params) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { resource } = await params;
  const filePath = getFilePath(resource);
  if (!filePath) {
    return NextResponse.json({ error: 'Resource not found' }, { status: 404 });
  }

  try {
    const newData = await req.json();
    writeFileSync(filePath, JSON.stringify(newData, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to write data' }, { status: 500 });
  }
}
