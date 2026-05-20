import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (!code) {
    // Hardcoded redirect
    return NextResponse.redirect('http://127.0.0.1:3000/?error=no_code');
  }

  // Hardcoded redirect to dashboard with the code
  return NextResponse.redirect(`http://127.0.0.1:3000/dashboard?code=${code}`);
}