import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const ageVerified = request.cookies.get("age_verified")?.value === "1";

  if (!ageVerified) {
    return NextResponse.json(
      { error: "Age confirmation required" },
      { status: 403 }
    );
  }
  const libraryId = process.env.BUNNY_STREAM_LIBRARY_ID;
  const apiKey = process.env.BUNNY_STREAM_API_KEY;

  if (!libraryId || !apiKey) {
    return NextResponse.json(
      { error: "Bunny Stream not configured" },
      { status: 503 }
    );
  }

  try {
    const response = await fetch(
      `https://video.bunnycdn.com/library/${libraryId}/videos?page=1&itemsPerPage=100&orderBy=date`,
      {
        headers: {
          AccessKey: apiKey,
          Accept: "application/json",
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Could not fetch videos" },
        { status: 502 }
      );
    }

    const data = await response.json();
    const items = Array.isArray(data.items) ? data.items : [];

    const videos = items.map((video: any) => ({
      id: video.guid,
      title: video.title.replace(/^\[[^\]]+\]\s*/, ""),
category: video.title.match(/^\[([^\]]+)\]/)?.[1] || "New",
      duration: video.length
        ? `${Math.floor(video.length / 60)}:${String(
            Math.floor(video.length % 60)
          ).padStart(2, "0")}`
        : "—",
      thumbnail: video.thumbnailFileName
        ? `https://vz-${libraryId}.b-cdn.net/${video.guid}/${video.thumbnailFileName}`
        : null,
      embedUrl: `https://player.mediadelivery.net/embed/${libraryId}/${video.guid}`,
      status: video.status,
    }));

    return NextResponse.json(videos);
  } catch {
    return NextResponse.json(
      { error: "Video list error" },
      { status: 500 }
    );
  }
}
