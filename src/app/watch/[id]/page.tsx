"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Video = {
  id: string;
  title: string;
  duration: string;
  embedUrl: string;
  thumbnail: string | null;
  category: string;
};

export default function WatchPage() {
  const params = useParams();
  const id = String(params.id);

  const [video, setVideo] = useState<Video | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVideo() {
      try {
        const response = await fetch("/api/videos");

        if (!response.ok) {
          throw new Error("Could not load videos");
        }

        const videos: Video[] = await response.json();
        const selected = videos.find((item) => item.id === id);

        setVideo(selected || null);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadVideo();
  }, [id]);

  if (loading) {
    return <main style={{ padding: 24 }}>Loading video...</main>;
  }

  if (!video) {
    return <main style={{ padding: 24 }}>Video not found.</main>;
  }

  return (
    <main style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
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
          title={video.title}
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

      <h1 style={{ marginTop: 20 }}>{video.title}</h1>

      <p style={{ color: "#aaa" }}>
        {video.category} · {video.duration}
      </p>
    </main>
  );
}
