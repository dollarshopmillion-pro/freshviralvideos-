
"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Video = {
  id?: string;
  videoId?: string;
  _id?: string;
  uuid?: string;
  title?: string;
  duration?: string;
  embedUrl?: string;
  thumbnail?: string | null;
  category?: string;
};

export default function WatchPage() {
  const params = useParams();
  const id = String(params.id ?? "");

  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    async function loadVideo() {
      setLoading(true);
      setError("");
      setVideo(null);

      try {
        const response = await fetch("/api/videos", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error(
            `API request failed: ${response.status}`
          );
        }

        const data = await response.json();

        const videos: Video[] = Array.isArray(data)
          ? data
          : Array.isArray(data.videos)
          ? data.videos
          : [];

        if (!videos.length) {
          throw new Error(
            "API returned no videos or an unexpected response."
          );
        }

        const selected = videos.find((item) => {
          const videoId = String(
            item.id ??
              item.videoId ??
              item._id ??
              item.uuid ??
              ""
          ).trim();

          return videoId === id;
        });

        if (!selected) {
          console.error(
            "Requested video ID:",
            id
          );

          console.error(
            "Available video IDs:",
            videos.map((item) =>
              item.id ??
              item.videoId ??
              item._id ??
              item.uuid
            )
          );

          throw new Error(
            "Video record not found in API response."
          );
        }

        if (!cancelled) {
          setVideo(selected);
        }
      } catch (err) {
        console.error("Watch page error:", err);

        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load video."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    if (id) {
      loadVideo();
    } else {
      setError("Video ID is missing.");
      setLoading(false);
    }

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <main style={{ padding: 24 }}>
        Loading video...
      </main>
    );
  }

  if (error || !video) {
    return (
      <main style={{ padding: 24 }}>
        <h1>Video not found</h1>

        <p>
          {error || "This video is unavailable."}
        </p>

        <a href="/">Back to videos</a>
      </main>
    );
  }

  if (!video.embedUrl) {
    return (
      <main style={{ padding: 24 }}>
        <h1>{video.title || "Video"}</h1>

        <p>
          Video record found, but embed URL is missing.
        </p>

        <a href="/">Back to videos</a>
      </main>
    );
  }

  return (
    <main
      style={{
        maxWidth: 1100,
        margin: "0 auto",
        padding: 16,
      }}
    >
      <a href="/" style={{ color: "#aaa" }}>
        ← Back to videos
      </a>

      <div
        style={{
          position: "relative",
          paddingTop: "56.25%",
          marginTop: 20,
          background: "#111",
          borderRadius: 12,
          overflow: "hidden",
        }}
      >
        <iframe
          src={video.embedUrl}
          title={video.title || "Video player"}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            border: 0,
          }}
        />
      </div>

      <h1 style={{ marginTop: 20 }}>
        {video.title || "Untitled video"}
      </h1>

      <p style={{ color: "#aaa" }}>
        {video.category || "Videos"}
        {" · "}
        {video.duration || ""}
      </p>
    </main>
  );
}
