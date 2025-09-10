// app/api/geocode/route.ts
import { NextResponse } from "next/server";

type GeocodeRequest = {
  addresses: string[];
};

export async function POST(req: Request) {
  const { addresses } = (await req.json()) as GeocodeRequest;

  if (!addresses || addresses.length === 0) {
    return NextResponse.json({ error: "Missing addresses" }, { status: 400 });
  }

  async function geocodeOne(address: string) {
    const url = `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(
      address
    )}`;

    const res = await fetch(url, {
      headers: {
        "User-Agent": "MyNextApp/1.0 (me@ssakhk.cz)",
      },
    });

    if (!res.ok) {
      throw new Error(`Nominatim request failed: ${res.status}`);
    }

    const data = await res.json();
    if (!data || data.length === 0) {
      return null;
    }

    const { lat, lon, display_name } = data[0];
    return {
      address,
      lat: parseFloat(lat),
      lon: parseFloat(lon),
      displayName: display_name,
    };
  }

  // zpracuj všechny adresy paralelně
  const results = await Promise.all(addresses.map(geocodeOne));
  const points = results.filter((p) => p !== null);

  return NextResponse.json({ points });
}
