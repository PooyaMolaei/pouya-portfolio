import { contact, site } from "@/data/site";
import { Container } from "./Container";
import { ExternalLink } from "./ExternalLink";

const socialLinks = [
  { label: "LinkedIn", href: site.links.linkedin },
  { label: "GitHub", href: site.links.github },
  { label: "YouTube", href: site.links.youtube },
];

export function Contact() {
  return (
    <footer id="contact" className="bg-slate-900">
      <Container className="flex flex-col gap-10 pb-14 pt-[88px]">
        <div className="flex max-w-[640px] flex-col gap-4">
          <h2 className="font-display text-[clamp(32px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.015em] text-white">
            {contact.heading}
          </h2>
          <p className="text-lg leading-[1.6] text-slate-300">{contact.body}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={`mailto:${site.email}`}
            className="flex min-h-12 items-center rounded-lg bg-white px-6 text-base font-semibold text-slate-900 hover:bg-slate-200"
          >
            {site.email}
          </a>
          {socialLinks.map((link) => (
            <ExternalLink
              key={link.label}
              href={link.href}
              className="flex min-h-12 items-center rounded-lg border border-slate-500 px-6 text-base font-semibold text-white hover:bg-slate-800"
            >
              {link.label}
            </ExternalLink>
          ))}
        </div>
        <p className="border-t border-slate-700 pt-8 text-sm text-slate-300">
          {site.name} · {site.location}
        </p>
      </Container>
    </footer>
  );
}
