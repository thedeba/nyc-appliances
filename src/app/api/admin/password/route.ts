import { NextRequest, NextResponse } from 'next/server';
import { getAdminCredentials, updateAdminPassword } from '@/lib/db';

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
    const adminData = await getAdminCredentials();
    if (!adminData) {
      return NextResponse.json({ error: 'Admin not initialized' }, { status: 500 });
    }

    if (currentPassword !== adminData.password) {
      return NextResponse.json({ error: 'Current password is incorrect' }, { status: 401 });
    }

    await updateAdminPassword(newPassword);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Password update error:', error);
    return NextResponse.json({ error: 'Failed to update password' }, { status: 500 });
  }
}
