import type { MetadataRoute } from "next";

const SITE_URL = "https://freshviralvideos.in";

export const dynamic = "force-dynamic";

type BunnyVideo = {
  guid: string;
  title?: string;
  dateUploaded?: string;
  status?: number;
};

type BunnyResponse = {
  items?: BunnyVideo[];
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const libraryId = process.env.BUNNY_STREAM_LIBRARY_ID?.trim();
  const apiKey = process.env.BUNNY_STREAM_API_KEY?.trim();

  if (!libraryId || !apiKey) {
    console.error("Bunny sitemap: required environment variables are missing.");
    return [];
  }

  const videos: BunnyVideo[] = [];
  let page = 1;
  const itemsPerPage = 100;

  try {
    while (true) {
      const response = await fetch(
        `https://video.bunnycdn.com/library/${libraryId}/videos?page=${page}&itemsPerPage=${itemsPerPage}&orderBy=date`,
        {
          headers: {
            AccessKey: apiKey,
            Accept: "application/json",
          },
          cache: "no-store",
        }
      );

      if (!response.ok) {
        const errorBody = (await response.text()).slice(0, 500);

        console.error("Bunny sitemap API rejected request:", {
          status: response.status,
          body: errorBody,
          page,
          libraryId,
        });

        throw new Error(`Bunny API error: ${response.status}`);
      }

      const data: BunnyResponse = await response.json();
      const batch = data.items ?? [];

      videos.push(...batch);

      if (batch.length < itemsPerPage) {
        break;
      }

      page++;
    }

    const statusCounts = videos.reduce<Record<string, number>>(
      (counts, video) => {
        const status = String(video.status ?? "missing");
        counts[status] = (counts[status] ?? 0) + 1;
        return counts;
      },
      {}
    );

    const publishedVideos = videos.filter(
      (video) => video.guid && (video.status === 3|| video.status === 4)
    );

    console.info("Bunny sitemap video diagnostics:", {
      totalVideos: videos.length,
      statusCounts,
      sitemapVideos: publishedVideos.length,
    });

    return publishedVideos.map((video) => ({
      url: `${SITE_URL}/watch/${video.guid}`,
      lastModified: video.dateUploaded
        ? new Date(video.dateUploaded)
        : new Date(),
    }));
  } catch (error) {
    console.error("Sitemap generation failed:", error);
    return [];
  }
}
