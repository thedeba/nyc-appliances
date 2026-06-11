import { NextRequest, NextResponse } from 'next/server';
import { readFileSync, writeFileSync } from 'fs';
import path from 'path';

function verifyToken(req: NextRequest): boolean {
  const auth = req.headers.get('Authorization');
  if (!auth) return false;
  return auth.replace('Bearer ', '').length > 10;
}

export async function PUT(req: NextRequest) {
  if (!verifyToken(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { currentPassword, newPassword } = await req.json();
    const filePath = path.join(process.cwd(), 'data', 'admin.json');
    const adminData = JSON.parse(readFileSync(filePath, 'utf-8'));

    if (currentPassword !== adminData.password) {
      return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
    }

    adminData.password = newPassword;
    writeFileSync(filePath, JSON.stringify(adminData, null, 2), 'utf-8');
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to update password' }, { status: 500 });
  }
}
