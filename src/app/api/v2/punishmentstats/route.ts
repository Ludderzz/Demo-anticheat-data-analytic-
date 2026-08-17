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

    const response = await fetch(`https://api.hypixel.net/v2/punishmentstats`, {
      headers: {
        'API-Key': apiKey,
      },
      next: { revalidate: 300 },
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.cause || 'Failed to fetch punishment stats from Hypixel API');
    }

    const formattedData = {
      success: true,
      watchdog_lastMinute: data.watchdog_lastMinute ?? 0,
      staff_rollingDaily: data.staff_rollingDaily ?? 0,
      watchdog_total: data.watchdog_total ?? 0,
      watchdog_rollingDaily: data.watchdog_rollingDaily ?? 0,
      staff_total: data.staff_total ?? 0,
    };

    return NextResponse.json(formattedData, { status: 200 });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || 'Internal Server Error' },
      { status: 500 }
    );
  }
}