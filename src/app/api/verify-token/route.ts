import { NextResponse } from 'next/server';
import { validateToken } from '@/lib/auth';

export async function POST(request: Request) {
  console.log('Verify token request received');
  console.log('Headers:', Object.fromEntries(request.headers.entries()));
  
  const decoded = validateToken(request);
  
  if (!decoded) {
    console.log('Token validation failed');
    return NextResponse.json({ valid: false, error: 'Invalid token' }, { status: 401 });
  }
  
  console.log('Token validation successful:', decoded);
  return NextResponse.json({ valid: true, decoded });
}