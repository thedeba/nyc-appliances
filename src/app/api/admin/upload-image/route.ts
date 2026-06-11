import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync, mkdirSync } from 'fs';
import path from 'path';

function verifyToken(req: NextRequest): boolean {
  const auth = req.headers.get('Authorization');
  if (!auth) return false;
  return auth.replace('Bearer ', '').length > 10;
}

function slugifyFilename(url: string): string {
  try {
    const urlObj = new URL(url);
    const ext = path.extname(urlObj.pathname) || '.jpg';
    const base = path.basename(urlObj.pathname, ext)
      .replace(/[^a-z0-9]/gi, '-')
      .toLowerCase()
      .slice(0, 60);
    return `${base}-${Date.now()}${ext}`;
  } catch {
    return `image-${Date.now()}.jpg`;
  }
}

export async function POST(req: NextRequest) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { url, folder = 'uploads' } = await req.json();

    if (!url || typeof url !== 'string') {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // Fetch the image from the provided URL
    const response = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; NYCAppliancesAdmin/1.0)' },
    });

    if (!response.ok) {
      return NextResponse.json({ error: `Failed to fetch image: ${response.status} ${response.statusText}` }, { status: 400 });
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) {
      return NextResponse.json({ error: 'URL does not point to an image' }, { status: 400 });
    }

    const buffer = Buffer.from(await response.arrayBuffer());

    // Determine save directory
    const saveDir = path.join(process.cwd(), 'public', 'images', folder);
    mkdirSync(saveDir, { recursive: true });

    const filename = slugifyFilename(url);
    const savePath = path.join(saveDir, filename);
    writeFileSync(savePath, buffer);

    const publicPath = `/images/${folder}/${filename}`;
    return NextResponse.json({ success: true, path: publicPath });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to download image' },
      { status: 500 }
    );
  }
}
