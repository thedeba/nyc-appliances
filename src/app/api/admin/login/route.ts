import { NextRequest, NextResponse } from 'next/server';
import { readFileSync } from 'fs';
import path from 'path';

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();

    const adminFilePath = path.join(process.cwd(), 'data', 'admin.json');
    const adminData = JSON.parse(readFileSync(adminFilePath, 'utf-8'));

    if (password !== adminData.password) {
      return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 });
    }

    // Simple token: base64 of password + secret + timestamp
    const token = Buffer.from(`${adminData.token_secret}:${Date.now()}`).toString('base64');

    return NextResponse.json({ success: true, token });
  } catch {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 });
  }
}
