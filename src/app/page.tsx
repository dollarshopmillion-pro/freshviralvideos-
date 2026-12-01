 "use client";
<div className="videoGrid">
  {filteredVideos.map((video) => (
    <article className="videoCard" key={video.id}>
      <Link
        href={`/watch/${encodeURIComponent(video.id)}`}
        aria-label={`Watch ${video.title}`}
        style={{
          display: "block",
          position: "relative",
          width: "100%",
          paddingTop: "56.25%",
          overflow: "hidden",
          borderRadius: "12px",
          background: "#111",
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
              background: "linear-gradient(135deg, #181818, #333)",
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
          }}
        >
          ▶
        </span>
      </Link>

      <div className="cardMeta">
        <span>{video.category}</span>
        <span>{video.duration}</span>
      </div>

      <h3>{video.title}</h3>
      <p>{video.description}</p>
    </article>
  ))}
</div>); }.
