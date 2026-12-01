
import { createHash, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const libraryId = process.env.BUNNY_STREAM_LIBRARY_ID;
  const apiKey = process.env.BUNNY_STREAM_API_KEY;
  const adminToken = process.env.BUNNY_UPLOAD_ADMIN_TOKEN;

  if (!libraryId || !apiKey || !adminToken) {
    return NextResponse.json(
      { error: "Upload service not configured" },
      { status: 503 }
    );
  }

  const auth = request.headers.get("authorization") || "";
  const provided = auth.startsWith("Bearer ")
    ? auth.slice(7)
    : "";

  const a = Buffer.from(provided);
  const b = Buffer.from(adminToken);

  if (
    a.length !== b.length ||
    !timingSafeEqual(a, b)
  ) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: { title?: string; category?: string };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }

  const title =
    typeof body.title === "string"
      ? body.title.trim()
      : "";

  if (!title || title.length > 120) {
    return NextResponse.json(
      { error: "Title must be 1–120 characters" },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(
      `https://video.bunnycdn.com/library/${libraryId}/videos`,
      {
        method: "POST",
        headers: {
          AccessKey: apiKey,
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
  title: `[${body.category || "Other"}] ${title}`,
}),
      }
    );

    if (!response.ok) {
      console.error("Bunny API error:", response.status);
      return NextResponse.json(
        { error: "Could not create video" },
        { status: 502 }
      );
    }

    const video = await response.json();

    if (!video.guid) {
      return NextResponse.json(
        { error: "Invalid Bunny response" },
        { status: 502 }
      );
    }

    const expirationTime =
      Math.floor(Date.now() / 1000) + 7200;

    const signature = createHash("sha256")
      .update(
        `${libraryId}${apiKey}${expirationTime}${video.guid}`
      )
      .digest("hex");

    return NextResponse.json(
      {
        videoId: video.guid,
        libraryId,
        expirationTime,
        signature,
        embedUrl:
          `https://iframe.mediadelivery.net/embed/${libraryId}/${video.guid}`,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { error: "Upload service error" },
      { status: 500 }
    );
  }
}

