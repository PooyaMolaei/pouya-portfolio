import { hero, site } from "@/data/site";
import { Container } from "./Container";
import { ExternalLink } from "./ExternalLink";

export function Hero() {
  return (
    <section id="top">
      <Container className="flex flex-wrap items-center gap-14 pb-[88px] pt-24">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-6">
          <p className="text-[15px] font-semibold uppercase tracking-[0.08em] text-accent">
            {site.role} · {site.location}
          </p>
          <h1 className="text-balance font-display text-[clamp(38px,5.2vw,64px)] font-bold leading-[1.06] tracking-[-0.02em]">
            {hero.headline}
          </h1>
          <p className="max-w-[560px] text-[19px] leading-[1.6] text-slate-700">
            {hero.intro}
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="flex min-h-12 items-center rounded-lg bg-accent px-6 text-base font-semibold text-white hover:bg-accent-hover"
            >
              See my projects
            </a>
            <ExternalLink
              href={site.links.github}
              className="flex min-h-12 items-center rounded-lg border border-slate-300 bg-white px-6 text-base font-semibold text-slate-900 hover:bg-slate-100"
            >
              GitHub
            </ExternalLink>
          </div>
        </div>

        <aside
          aria-label="Currently building"
          className="flex min-w-0 flex-[1_1_340px] flex-col gap-5 rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_12px_32px_rgba(15,23,42,0.06)]"
        >
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-slate-600">
            Currently building
          </p>
          <ul className="flex flex-col gap-5">
            {hero.currentlyBuilding.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-1.5 border-b border-slate-200 pb-5 last:border-b-0 last:pb-0"
              >
                <p className="font-display text-xl font-semibold">
                  {item.name}
                </p>
                <p className="text-[15px] leading-normal text-slate-600">
                  {item.summary}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </Container>
    </section>
  );
}
