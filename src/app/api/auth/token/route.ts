import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const { code, verifier } = await request.json();

  console.log("Exchanging token with Verifier:", verifier ? "Exists" : "MISSING!");
  console.log("Exchanging token with Code:", code ? "Exists" : "MISSING!");

  // DEBUG: Let's make sure the secrets are actually loading
  if (!process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID || !process.env.SPOTIFY_CLIENT_SECRET) {
    console.error("CRITICAL: Missing Spotify Client ID or Secret in .env.local");
    return NextResponse.json({ error: "Server configuration error: Missing Spotify credentials" }, { status: 500 });
  }

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      // FIXED: Using NEXT_PUBLIC_SPOTIFY_CLIENT_ID to match your .env.local file!
      client_id: process.env.NEXT_PUBLIC_SPOTIFY_CLIENT_ID!,
      client_secret: process.env.SPOTIFY_CLIENT_SECRET!,
      grant_type: 'authorization_code',
      code,
      // Hardcoded to match exactly
      redirect_uri: 'http://127.0.0.1:3000/api/auth/callback',
      code_verifier: verifier,
    }),
  });

  const data = await response.json();
  
  if (data.error) {
    console.error("SPOTIFY TOKEN ERROR:", data.error, data.error_description);
    return NextResponse.json({ error: data.error }, { status: 400 });
  }

  console.log("Token successfully fetched!");
  return NextResponse.json({ access_token: data.access_token });
}