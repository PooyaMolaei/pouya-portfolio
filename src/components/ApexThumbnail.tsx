import { site } from "@/data/site";
import { ExternalLink } from "./ExternalLink";

const ledgerRows = [
  { label: "DEPOSIT", value: "+250.00", tone: "credit" },
  { label: "TRANSFER", value: "-100.00", tone: "neutral" },
  { label: "REJECTED", value: "400", tone: "rejected" },
] as const;

const valueColour = {
  credit: "text-green-300",
  neutral: "text-white",
  rejected: "text-amber-400",
} as const;

/**
 * The cover for the Apex video series, drawn in CSS instead of an image.
 * Every size is in `cqw` (a percentage of the card's own width), so the
 * artwork scales as one piece wherever the card is placed.
 */
export function ApexThumbnail() {
  return (
    <div className="@container">
      <ExternalLink
        href={site.links.apexSeries}
        aria-label="Watch the Apex series on YouTube"
        className="relative flex aspect-video w-full flex-col justify-between overflow-hidden rounded-2xl bg-slate-900 p-[6cqw] text-white"
      >
        <span className="text-[max(11px,2.5cqw)] font-semibold uppercase tracking-widest text-slate-300">
          Video series · Java · Spring Boot
        </span>

        <span className="flex max-w-[52cqw] flex-col gap-[1.5cqw]">
          <span className="font-display text-[15cqw] font-bold leading-[0.9] tracking-[-0.03em]">
            APEX
          </span>
          <span className="text-[max(12px,3.3cqw)] leading-[1.35] text-slate-200">
            Building a core banking engine, one video at a time
          </span>
        </span>

        <span className="flex items-center gap-[2.5cqw] text-[max(12px,3cqw)] font-semibold">
          <span className="flex size-[9cqw] items-center justify-center rounded-full bg-accent">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="ml-[0.5cqw] size-[4cqw] fill-white"
            >
              <path d="M6 4l14 8-14 8z" />
            </svg>
          </span>
          Watch the series
        </span>

        <span
          aria-hidden="true"
          className="absolute right-[6cqw] top-1/2 flex w-[32cqw] -translate-y-1/2 flex-col gap-[1.6cqw] font-mono text-[max(9px,2.3cqw)] font-semibold"
        >
          {ledgerRows.map((row) => (
            <span
              key={row.label}
              className={`flex justify-between rounded-[1.4cqw] border bg-slate-800 px-[2.2cqw] py-[1.8cqw] ${
                row.tone === "rejected" ? "border-amber-400" : "border-slate-700"
              }`}
            >
              <span
                className={
                  row.tone === "rejected" ? "text-amber-400" : "text-slate-300"
                }
              >
                {row.label}
              </span>
              <span className={valueColour[row.tone]}>{row.value}</span>
            </span>
          ))}
        </span>
      </ExternalLink>
    </div>
  );
}
