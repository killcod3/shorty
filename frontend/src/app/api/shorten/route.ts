import { NextRequest, NextResponse } from 'next/server';

// Types
interface ShortenRequest {
  url: string;
  recaptchaToken: string;
}

// Environment variables
const RECAPTCHA_SECRET_KEY = process.env.RECAPTCHA_SECRET_KEY!;
const CLOUDFLARE_API_TOKEN = process.env.CLOUDFLARE_API_TOKEN!;
const CLOUDFLARE_ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID!;
const CLOUDFLARE_KV_NAMESPACE_ID = process.env.CLOUDFLARE_KV_NAMESPACE_ID!;
const DOMAIN = process.env.DOMAIN || 'go-shorty.killcod3.com';

// TTL constants (same as Go backend)
const TTL_7_DAYS = 604800; // 7 days in seconds

export async function POST(request: NextRequest) {
  try {
    const body: ShortenRequest = await request.json();
    const { url, recaptchaToken } = body;

    // Validate input
    if (!url || !recaptchaToken) {
      return NextResponse.json(
        { success: false, error: 'URL and reCAPTCHA token are required' },
        { status: 400 }
      );
    }

    // Validate reCAPTCHA
    const isValidRecaptcha = await verifyRecaptcha(recaptchaToken);
    if (!isValidRecaptcha) {
      return NextResponse.json(
        { success: false, error: 'reCAPTCHA verification failed' },
        { status: 400 }
      );
    }

    // Validate URL
    if (!isValidURL(url)) {
      return NextResponse.json(
        { success: false, error: 'Invalid URL format' },
        { status: 400 }
      );
    }

    // Generate short code
    const shortCode = generateShortCode();

    // Store in Cloudflare KV with TTL
    await storeInKV(shortCode, url);

    // Return success
    const shortUrl = `https://${DOMAIN}/${shortCode}`;
    return NextResponse.json({
      success: true,
      shortUrl,
      originalUrl: url,
      shortCode,
      expiresIn: '7 days'
    });

  } catch (error) {
    console.error('Shorten URL error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// Helper functions (port from Go backend)
async function verifyRecaptcha(token: string): Promise<boolean> {
  try {
    const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: `secret=${RECAPTCHA_SECRET_KEY}&response=${token}`,
    });

    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error('reCAPTCHA verification error:', error);
    return false;
  }
}

function isValidURL(string: string): boolean {
  try {
    new URL(string);
    return true;
  } catch {
    return false;
  }
}

function generateShortCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 7; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

async function storeInKV(key: string, value: string): Promise<void> {
  const url = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/storage/kv/namespaces/${CLOUDFLARE_KV_NAMESPACE_ID}/values/${key}?expiration_ttl=${TTL_7_DAYS}`;

  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${CLOUDFLARE_API_TOKEN}`,
      'Content-Type': 'text/plain',
    },
    body: value,
  });

  if (!response.ok) {
    throw new Error(`KV storage failed: ${response.status}`);
  }
}
