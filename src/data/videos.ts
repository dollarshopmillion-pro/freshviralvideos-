export type VideoItem = {
  id: number;
  title: string;
  category: string;
  duration: string;
  label: string;
  description: string;
  embedUrl?: string;
};

export const videos: VideoItem[] = [
  {
    id: 1,
    title: "Uploaded Video",
    category: "New",
    duration: "00:00",
    label: "NEW",
    description: "Video hosted on Bunny Stream.",
    embedUrl:
      "https://player.mediadelivery.net/embed/827154/7f71e3b8-f194-4d8f-84e4-3600e569003f",
  },
];
