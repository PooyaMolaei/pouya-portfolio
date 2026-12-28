import { skills } from "@/data/site";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills">
      <Container className="flex flex-col gap-10 py-[88px]">
        <SectionHeading eyebrow="Skills" title="What I work with" />
        <div className="flex flex-wrap gap-6">
          {skills.map((group) => (
            <div
              key={group.title}
              className="flex min-w-0 flex-[1_1_300px] flex-col gap-[18px] rounded-2xl border border-slate-200 bg-white p-7"
            >
              <h3 className="font-display text-xl font-semibold">
                {group.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-slate-600">
                {group.note}
              </p>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md bg-slate-100 px-3 py-[7px] text-sm font-medium"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
