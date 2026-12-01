
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AgeNotice from "@/components/AgeNotice";

type VideoItem = {
  id: string;
  title: string;
  duration: string;
  thumbnail: string | null;
  category: string;
  description: string;
};

type ApiVideo = {
  id?: string | number;
  title?: string;
  duration?: string;
  thumbnail?: string | null;
  category?: string;
  description?: string;
};

const categories = [
  "All",
  "New",
  "Amateur",
  "Asian",
  "Black and White",
  "Cartoons",
  "Funny",
  "Hentai",
  "Latina",
  "Mature",
  "POV",
  "Other",
  "Vintage",
  "Webcam",
];

export default function HomePage() {
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadVideos() {
      try {
        const response = await fetch("/api/videos");

        if (!response.ok) {
          throw new Error("Could not load videos.");
        }

        const data = (await response.json()) as ApiVideo[];

        if (!Array.isArray(data)) {
          throw new Error("Invalid video list.");
        }

        const formattedVideos: VideoItem[] = data
          .filter((video) => video.id !== undefined)
          .map((video) => ({
            id: String(video.id),
            title: video.title || "Untitled Video",
            duration: video.duration || "—",
            thumbnail: video.thumbnail || null,
            category: video.category || "New",
            description:
              video.description || "Video hosted on Bunny Stream.",
          }));

        setVideos(formattedVideos);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong loading videos."
        );
      } finally {
        setLoading(false);
      }
    }

    loadVideos();
  }, []);

  const filteredVideos = videos.filter((video) => {
    const matchesCategory =
      activeCategory === "All" ||
      video.category === activeCategory;

    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      video.title.toLowerCase().includes(search) ||
      video.description.toLowerCase().includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      <AgeNotice />

      <header className="topbar">
        <a className="brand" href="/">
          <span className="brandIcon">X</span>
          <span>
            XXX<span className="red">VIRAL</span>
            <small>VIDEOS 2027</small>
          </span>
        </a>

        <nav>
          <a href="#browse">Browse</a>
          <a href="#about">About</a>
        </nav>

        <span className="demoPill">VIDEO LIBRARY</span>
      </header>

      <section className="hero">
        <div className="heroContent">
          <p className="eyebrow">
            <span className="liveDot" />
            VIDEO STREAMING
          </p>

          <h1>
            Discover the <span className="red">experience.</span>
          </h1>

          <p className="heroText">
            Browse videos hosted securely on Bunny Stream.
          </p>

          <a className="primaryButton linkButton" href="#browse">
            Explore videos <span>→</span>
          </a>

          <p className="heroNote">
            Videos load automatically from your library
          </p>
        </div>

        <div className="heroArt" aria-label="Decorative artwork">
          <div className="orb orbOne" />
          <div className="orb orbTwo" />

          <div className="heroTile">
            <span className="tilePlay">▶</span>
            <b>STREAMING</b>
            <small>BUNNY STREAM</small>
          </div>
        </div>
      </section>

      <section className="stats">
        <div>
          <strong>{String(videos.length).padStart(2, "0")}</strong>
          <span>Videos</span>
        </div>

        <div>
          <strong>
            {String(filteredVideos.length).padStart(2, "0")}
          </strong>
          <span>Showing</span>
        </div>

        <div>
          <strong>HD</strong>
          <span>Video hosting</span>
        </div>
      </section>

      <section className="catalogue" id="browse">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">THE CATALOGUE</p>
            <h2>Browse videos</h2>
          </div>

          <span className="muted">
            {videos.length} videos
          </span>
        </div>

        <input
          type="search"
          className="searchInput"
          placeholder="Search videos..."
          value={searchTerm}
          onChange={(event) =>
            setSearchTerm(event.target.value)
          }
          aria-label="Search videos"
        />

        <p className="intro">
          Explore the video collection.
        </p>

        <div className="chips">
          {categories.map((category) => (
            <button
              type="button"
              className={
                activeCategory === category
                  ? "chip active"
                  : "chip"
              }
              key={category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <p className="intro">Loading videos...</p>
        )}

        {!loading && error && (
          <p className="intro">{error}</p>
        )}

        {!loading &&
          !error &&
          filteredVideos.length === 0 && (
            <p className="intro">No videos found.</p>
          )}

        <div className="videoGrid">
          {filteredVideos.map((video) => (
            <article className="videoCard" key={video.id}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  paddingTop: "56.25%",
                  overflow: "hidden",
                  borderRadius: "12px",
                  background: "#111",
                }}
              >
                <Link
                  href={`/watch/${encodeURIComponent(video.id)}`}
                  aria-label={`Watch ${video.title}`}
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "block",
                    textDecoration: "none",
                  }}
                >
                  {video.thumbnail ? (
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      loading="lazy"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  ) : (
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontSize: "42px",
                        background:
                          "linear-gradient(135deg, #181818, #333)",
                      }}
                    >
                      ▶
                    </span>
                  )}

                  <span
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "white",
                      fontSize: "42px",
                      textShadow: "0 2px 12px #000",
                      pointerEvents: "none",
                    }}
                  >
                    ▶
                  </span>
                </Link>
              </div>

              <div className="cardMeta">
                <span>{video.category}</span>
                <span>{video.duration}</span>
              </div>

              <h3>{video.title}</h3>

              <p>{video.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="compliance" id="about">
        <div>
          <p className="eyebrow">BEFORE ANY LAUNCH</p>

          <h2>Rights. Safety. Compliance.</h2>

          <p>
            Publish only content you have documented
            permission to distribute. Confirm provider
            approval, performer age and consent records,
            and applicable legal requirements before
            launching.
          </p>
        </div>

        <ul>
          <li>Documented distribution rights</li>
          <li>Verified adult performers and releases</li>
          <li>Country-specific access controls</li>
          <li>Privacy and takedown process</li>
        </ul>
      </section>

      <footer>
        <a className="brand footerBrand" href="/">
          <span className="brandIcon">X</span>

          <span>
            XXX<span className="red">VIRAL</span>
            <small>VIDEOS 2027</small>
          </span>
        </a>

        <p>© 2027 Video platform</p>

        <div>
          <a href="#about">Compliance</a>
          <a href="#browse">Catalogue</a>
        </div>
      </footer>
    </main>
  );
}
