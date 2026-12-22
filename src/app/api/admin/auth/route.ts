import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';
const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;
const attempts = new Map<string, { count: number; timestamp: number }>();

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();

    const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
    const now = Date.now();
    const record = attempts.get(ip);
    if (record && now - record.timestamp < WINDOW_MS && record.count >= MAX_ATTEMPTS) {
      return NextResponse.json({ error: 'Too many login attempts. Please try again later.' }, { status: 429 });
    }

    console.log('Login attempt:', { username, passwordLength: password?.length, hasHash: !!ADMIN_PASSWORD_HASH });

    let valid = false;
    if (ADMIN_PASSWORD_HASH) {
      console.log('Using bcrypt hash comparison');
      valid = await bcrypt.compare(password, ADMIN_PASSWORD_HASH);
      console.log('Bcrypt comparison result:', valid);
    } else {
      console.log('Using plain text comparison');
      valid = password === ADMIN_PASSWORD;
      console.log('Plain text comparison result:', valid);
    }

    console.log('Username check:', username === ADMIN_USERNAME);
    console.log('Password check:', valid);

    if (username === ADMIN_USERNAME && valid) {
      attempts.delete(ip);
      const token = jwt.sign({ authenticated: true }, JWT_SECRET, { expiresIn: '24h' });
      console.log('Login successful, token generated');
      return NextResponse.json({ success: true, token });
    }

    if (record && now - record.timestamp < WINDOW_MS) {
      attempts.set(ip, { count: record.count + 1, timestamp: record.timestamp });
    } else {
      attempts.set(ip, { count: 1, timestamp: now });
    }

    console.log('Login failed - invalid credentials');
    return NextResponse.json({ success: false, error: 'Invalid credentials' }, { status: 401 });
  } catch (error) {
    console.error('Authentication error:', error);
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}