import type { Metadata } from "next";
import {
  ImpactSnapshotSection,
  FeaturedVideosSection,
  ImpactStorySection,
} from "@/components/sections/home";
import { Reveal } from "@/components/ui/reveal";
import {
  getImpactStories,
  getImpactStoryPhotos,
} from "@/lib/services/impact-story.service";
import { getFeaturedVideos } from "@/lib/services/featured-video.service";

export const metadata: Metadata = {
  title: "Cerita Dampak",
  description:
    "Cerita, angka, dan video dampak nyata dari program Jalan Langit Foundation.",
  alternates: { canonical: "/cerita-dampak" },
};

export default async function CeritaDampakPage() {
  const [impactStories, impactStoryPhotos, featuredVideos] = await Promise.all([
    getImpactStories(),
    getImpactStoryPhotos(),
    getFeaturedVideos(),
  ]);

  return (
    <main className="flex-1 w-full flex flex-col">
      <Reveal>
        <FeaturedVideosSection
          videos={featuredVideos}
          afterHeader={<ImpactSnapshotSection variant="embedded" />}
        />
      </Reveal>

      <Reveal>
        <ImpactStorySection stories={impactStories} photos={impactStoryPhotos} />
      </Reveal>
    </main>
  );
}