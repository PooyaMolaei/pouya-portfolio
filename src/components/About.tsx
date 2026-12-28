import { about } from "@/data/site";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function About() {
  const { education } = about;

  return (
    <section id="about">
      <Container className="flex flex-wrap gap-x-16 gap-y-6 py-[88px]">
        <div className="min-w-0 flex-[1_1_280px]">
          <SectionHeading eyebrow="About" title={about.heading} />
        </div>
        <div className="flex min-w-0 flex-[2_1_420px] flex-col gap-[18px]">
          {about.paragraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[17px] leading-[1.7] text-slate-700"
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-3.5 flex flex-col gap-1 rounded-xl border border-slate-200 bg-white px-6 py-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-slate-600">
              Education
            </p>
            <p className="font-display text-[19px] font-semibold">
              {education.credential}
            </p>
            <p className="text-[15px] text-slate-600">
              {education.school} · {education.year}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
