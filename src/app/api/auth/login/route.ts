import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import crypto from 'crypto';

function base64URLEncode(str: Buffer) {
  return str.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

function sha256(buffer: string) {
  return crypto.createHash('sha256').update(buffer).digest();
}

export async function GET() {
  const codeVerifier = base64URLEncode(crypto.randomBytes(32));
  const codeChallenge = base64URLEncode(sha256(codeVerifier));

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: process.env.SPOTIFY_CLIENT_ID!,
    scope: 'user-top-read user-read-recently-played user-read-private',
    code_challenge_method: 'S256',
    code_challenge: codeChallenge,
    // Hardcoded to exactly match what you put in Spotify Dashboard
    redirect_uri: 'http://127.0.0.1:3000/api/auth/callback',
  });

  const res = NextResponse.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`);
  
  const cookieStore = await cookies();
  cookieStore.set('spotify_code_verifier', codeVerifier, {
    path: '/',
    httpOnly: true,
    secure: false, // Must be false for local http
    maxAge: 600,
  });

  return res;
}