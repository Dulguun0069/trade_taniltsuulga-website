import { NextResponse } from 'next/server';
import { requireAuth } from '@/lib/auth';
import path from 'path';
import fs from 'fs/promises';
import { v4 as uuidv4 } from 'uuid';

// Ensure uploads directory exists
const UPLOAD_DIR = path.join(process.cwd(), 'public', 'uploads');

async function ensureUploadDir() {
  try {
    await fs.access(UPLOAD_DIR);
  } catch {
    await fs.mkdir(UPLOAD_DIR, { recursive: true });
  }
}

export async function POST(request: Request) {
  console.log('Upload request received');
  console.log('Headers:', Object.fromEntries(request.headers.entries()));
  
  // Check for token in URL parameter as fallback
  const url = new URL(request.url);
  const tokenParam = url.searchParams.get('token');
  if (tokenParam) {
    console.log('Found token in URL parameter');
    // Create a new request with the token in the header
    const headers = new Headers(request.headers);
    headers.set('authorization', `Bearer ${tokenParam}`);
    request = new Request(request.url, {
      method: request.method,
      headers: headers,
      body: request.body
    });
  }
  
  const authError = requireAuth(request);
  if (authError) {
    console.log('Auth error:', authError);
    console.log('Authorization header:', request.headers.get('authorization'));
    return authError;
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'Only image files are allowed' }, { status: 400 });
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be less than 5MB' }, { status: 400 });
    }

    // Ensure upload directory exists
    await ensureUploadDir();

    // Generate unique filename
    const fileExt = path.extname(file.name);
    const fileName = `${uuidv4()}${fileExt}`;
    const filePath = path.join(UPLOAD_DIR, fileName);

    // Convert file to buffer and save
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    await fs.writeFile(filePath, buffer);

    // Return the public URL
    const imageUrl = `/uploads/${fileName}`;
    
    console.log('Upload successful:', imageUrl);
    return NextResponse.json({ success: true, url: imageUrl });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to upload file' }, { status: 500 });
  }
}