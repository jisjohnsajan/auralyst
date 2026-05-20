import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get('endpoint');
  const token = request.headers.get('Authorization')?.replace('Bearer ', '');
  
  if (!endpoint || !token) {
    return NextResponse.json({ error: 'Missing endpoint or token' }, { status: 400 });
  }

  const url = endpoint.startsWith('http') ? endpoint : `https://api.spotify.com/v1${endpoint}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });

  // Read as text first so we don't crash on non-JSON responses
  const responseText = await res.text();
  console.log("RAW SPOTIFY RESPONSE:", responseText);

  try {
    const data = JSON.parse(responseText);
    if (!res.ok) {
      console.error("SPOTIFY PROXY ERROR:", JSON.stringify(data, null, 2));
      return NextResponse.json(data, { status: res.status });
    }
    return NextResponse.json(data);
  } catch (e) {
    // Spotify returned plain text (like "Active premium required")
    return NextResponse.json({ 
      error: { 
        status: res.status, 
        message: `Spotify returned non-JSON: ${responseText}` 
      } 
    }, { status: res.status });
  }
}