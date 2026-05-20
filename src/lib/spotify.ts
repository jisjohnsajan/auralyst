export const SPOTIFY_SCOPES = 'user-top-read user-read-recently-played user-read-private';

function generateRandomString(length: number) {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], '');
}

async function sha256(plain: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return window.crypto.subtle.digest('SHA-256', data);
}

function base64urlencode(buffer: ArrayBuffer) {
  const bytes = new Uint8Array(buffer);
  let str = '';
  bytes.forEach((b) => (str += String.fromCharCode(b)));
  return btoa(str).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export async function generateCodeChallenge(verifier: string) {
  const hashed = await sha256(verifier);
  return base64urlencode(hashed);
}

export function generateVerifier() {
  return generateRandomString(128);
}

export async function fetchWebApi(token: string, endpoint: string, timeRange?: string) {
  const fullEndpoint = timeRange 
    ? `${endpoint}?time_range=${timeRange}&limit=20`
    : endpoint;

  const proxyUrl = `/api/spotify?endpoint=${encodeURIComponent(fullEndpoint)}`;
    
  const res = await fetch(proxyUrl, {
    headers: { Authorization: `Bearer ${token}` },
  });
  
  if (!res.ok) {
    // Just throw the error, the dashboard will catch it and use Demo Mode
    throw new Error(`Spotify API error: ${res.status}`);
  }
  
  return res.json();
}