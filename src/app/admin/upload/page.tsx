"use client";

import { useState } from "react";
import { Upload } from "tus-js-client";

export default function AdminUploadPage() {
  const [token, setToken] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Amateur"); 
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const [busy, setBusy] = useState(false);

  async function startUpload() {
    if (!token.trim() || !title.trim() || !file) {
      setStatus("Enter admin token, video title, and select a video.");
      return;
    }

    setBusy(true);
    setStatus("Preparing upload...");
    setProgress(0);

    try {
      const response = await fetch("/api/admin/bunny-upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      
      const data = await response.json();
      const response = await fetch("/api/admin/bunny-upload", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: title.trim(),
    category,
  }),
});

const data = await response.json();
  

      if (!response.ok) {
        throw new Error(data.error || "Could not prepare upload.");
      }

      const upload = new Upload(file, {
        endpoint: "https://video.bunnycdn.com/tusupload",
        headers: {
          AuthorizationSignature: data.signature,
          AuthorizationExpire: String(data.expirationTime),
          VideoId: data.videoId,
          LibraryId: String(data.libraryId),
        },
        metadata: {
          filename: file.name,
          filetype: file.type || "application/octet-stream",
        },
        retryDelays: [0, 1000, 3000, 5000],
        onError(error) {
          setStatus(`Upload failed: ${error.message}`);
          setBusy(false);
        },
        onProgress(bytesUploaded, bytesTotal) {
          const percent = Math.floor(
            (bytesUploaded / bytesTotal) * 100
          );
          setProgress(percent);
          setStatus(`Uploading: ${percent}%`);
        },
        onSuccess() {
          setProgress(100);
          setStatus(`Upload complete. Video ID: ${data.videoId}`);
          setBusy(false);
        },
      });

      upload.start();
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Upload error."
      );
      setBusy(false);
    }
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", padding: 20 }}>
      <h1>Private Video Upload</h1>

      <label>Admin token</label>
      <input
        type="password"
        value={token}
        onChange={(e) => setToken(e.target.value)}
        autoComplete="off"
        style={{ display: "block", width: "100%", margin: "8px 0 20px" }}
      />

      <label>Video title</label>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: "block", width: "100%", margin: "8px 0 20px" }}
      />
     <label>Category</label>
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  style={{
    display: "block",
    width: "100%",
    margin: "8px 0 20px",
    padding: "10px",
  }}
>
  {[
    "Amateur",
    "Anal",
    "Arab",
    "Asian",
    "BBW",
    "BDSM",
    "Big Ass",
    "Big Cock",
    "Big Tits",
    "Bisexual",
    "Black and White",
    "Blowjob",
    "Cartoons",
    "Casting",
    "Celebrity",
    "Creampie",
    "Cuckold",
    "Cumshot",
    "Cunnilingus",
    "DP",
    "Ebony",
    "Fake Taxi",
    "Fetish",
    "Fisting",
    "Funny Sex",
    "Gangbang",
    "Gay",
    "Girl Masturbating",
    "Granny",
    "Group Sex",
    "Hairy",
    "Handjob",
    "Hardcore",
    "Hentai",
    "Interracial",
    "Latina",
    "Lesbian",
    "MILF",
    "Mature 40+",
    "Missionary",
    "Mixed",
    "Old and Young",
    "POV",
    "Pregnant",
    "Other",
    "Russian",
    "Transgender",
    "Small Tits",
    "Swingers",
    "Threesome",
    "Toys",
    "Vintage",
    "Webcam",
  ].map((item) => (
    <option key={item} value={item}>
      {item}
    </option>
  ))}
</select> 
      <input
        type="file"
        accept="video/*"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        style={{ display: "block", margin: "8px 0 20px" }}
      />

      <button
        onClick={startUpload}
        disabled={busy}
        style={{ padding: "12px 20px" }}
      >
        {busy ? "Uploading..." : "Upload video"}
      </button>

      <p>{status}</p>
      <progress value={progress} max={100} style={{ width: "100%" }} />
    </main>
  );
}
