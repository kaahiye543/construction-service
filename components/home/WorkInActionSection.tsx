import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoThumbnail } from "@/components/video/VideoThumbnail";
import { getPublishedShowcaseVideos, type VideoCategory } from "@/lib/videos";

const categoryLabels: Record<VideoCategory, string> = {
  construction: "Construction",
  "building-design": "Building Design",
  renovation: "Renovation",
  painting: "Painting",
  "interior-decoration": "Interior Decoration",
  landscaping: "Landscaping",
};

export function WorkInActionSection() {
  const videos = getPublishedShowcaseVideos();
  if (videos.length === 0) return null;

  return (
    <section className="bg-paper py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Project media"
          title="Our Work in Action"
          description="Video from REDO projects and service areas. Only verified REDO footage is published here."
          align="center"
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((entry) => (
            <article key={entry.id} className="min-w-0">
              <VideoThumbnail entry={entry} />
              <h3 className="mt-4 text-lg font-semibold text-brand-dark">
                {entry.title}
              </h3>
              {entry.category ? (
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-brand">
                  {categoryLabels[entry.category]}
                </p>
              ) : null}
              {entry.description ? (
                <p className="mt-2 text-sm leading-7 text-muted">
                  {entry.description}
                </p>
              ) : null}
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}