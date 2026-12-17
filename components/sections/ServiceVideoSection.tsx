import { Container } from "@/components/layout/Container";
import { VideoThumbnail } from "@/components/video/VideoThumbnail";
import type { VideoEntry } from "@/lib/videos";

type ServiceVideoSectionProps = {
  entry: VideoEntry;
};

export function ServiceVideoSection({ entry }: ServiceVideoSectionProps) {
  return (
    <section className="border-y border-line bg-paper py-14 sm:py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-2xl font-semibold text-brand-dark">
            Service video
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm leading-7 text-muted">
            REDO footage for {entry.title}.
          </p>
          <div className="mt-8">
            <VideoThumbnail entry={entry} featured />
          </div>
        </div>
      </Container>
    </section>
  );
}