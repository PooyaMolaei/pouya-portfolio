import { site, videos } from "@/data/site";
import { ApexThumbnail } from "./ApexThumbnail";
import { Container } from "./Container";
import { ExternalLink } from "./ExternalLink";
import { SectionHeading } from "./SectionHeading";

export function Videos() {
  return (
    <section id="videos" className="border-y border-slate-200 bg-white">
      <Container className="flex flex-wrap items-center gap-12 py-[88px]">
        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-[18px]">
          <SectionHeading eyebrow="Videos" title={videos.heading} />
          <p className="text-[17px] leading-[1.65] text-slate-700">
            {videos.body}
          </p>
          <ExternalLink
            href={site.links.apexSeries}
            className="mt-2 flex min-h-12 items-center self-start rounded-lg border border-slate-300 bg-white px-6 text-base font-semibold text-slate-900 hover:bg-slate-100"
          >
            Watch on YouTube
          </ExternalLink>
        </div>
        <div className="min-w-0 flex-[1_1_420px]">
          <ApexThumbnail />
        </div>
      </Container>
    </section>
  );
}
