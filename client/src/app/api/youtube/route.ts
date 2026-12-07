import { NextResponse } from "next/server";
import { featuredVideos } from "@/data/videos";

export const revalidate = 21600; // Cache for 6 hours (21600 seconds) as per specification

export async function GET() {
  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;

  if (apiKey && channelId) {
    try {
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/search?key=${apiKey}&channelId=${channelId}&part=snippet,id&order=date&maxResults=10`,
        { next: { revalidate: 21600 } }
      );
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({
          source: "live_youtube_api",
          items: data.items,
        });
      }
    } catch (error) {
      console.warn("YouTube API fetch failed, falling back to curated archive:", error);
    }
  }

  // Curated fallback data
  return NextResponse.json({
    source: "curated_archive",
    items: featuredVideos,
  });
}
