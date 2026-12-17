import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VideoThumbnail } from "@/components/video/VideoThumbnail";
import {
  companyIntroSection,
  companyIntroductionVideo,
} from "@/lib/videos";

export function CompanyIntroVideoSection() {
  return (
    <section className="border-y border-line bg-white py-16 sm:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="order-2 lg:order-1">
            <SectionHeading
              eyebrow="Company video"
              title={companyIntroSection.heading}
              description={companyIntroSection.description}
            />
            <p className="mt-4 text-sm leading-7 text-muted">
              Select play to watch when your introduction video is available, or
              to see how it will appear on the site.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <VideoThumbnail entry={companyIntroductionVideo} featured />
          </div>
        </div>
      </Container>
    </section>
  );
}