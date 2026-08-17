import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const apiKey = process.env.HYPIXEL_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: 'Hypixel API key is not configured on the server.' },
        { status: 500 }
      );
    }

    const response = await fetch(`https://api.hypixel.net/v2/counts`, {
      headers: {
        'API-Key': apiKey,
      },
      next: { revalidate: 60 }, // Cache the result for 60 seconds to prevent rate limiting
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.cause || 'Failed to fetch player counts from Hypixel API');
    }

    return NextResponse.json({ success: true, data }, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}