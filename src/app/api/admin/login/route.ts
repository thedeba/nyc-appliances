import { NextRequest, NextResponse } from 'next/server';
import { getAdminCredentials } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    const adminData = await getAdminCredentials();
    if (!adminData) {
      return NextResponse.json({ success: false, message: 'Admin not initialized' }, { status: 500 });
    }

    if (password !== adminData.password) {
      return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 });
    }

    // Simple token: base64 of password + secret + timestamp
    const token = Buffer.from(`${adminData.token_secret}:${Date.now()}`).toString('base64');

    return NextResponse.json({ success: true, token });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
