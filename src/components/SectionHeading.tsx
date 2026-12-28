type SectionHeadingProps = {
  eyebrow: string;
  title: string;
};

export function SectionHeading({ eyebrow, title }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-3">
      <p className="text-sm font-semibold uppercase tracking-[0.08em] text-accent">
        {eyebrow}
      </p>
      <h2 className="font-display text-[clamp(30px,3.6vw,42px)] font-bold leading-[1.12] tracking-[-0.015em]">
        {title}
      </h2>
    </div>
  );
}
