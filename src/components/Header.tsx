import { navigation, site } from "@/data/site";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-3.5">
        <a
          href="#top"
          className="flex min-h-11 items-center font-display text-xl font-bold text-slate-900"
        >
          {site.name}
        </a>
        <nav
          aria-label="Main"
          className="flex flex-wrap items-center gap-x-7 gap-y-1"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-11 items-center text-[15px] font-medium text-slate-700 hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="flex min-h-11 items-center rounded-lg bg-accent px-5 text-[15px] font-semibold text-white hover:bg-accent-hover"
          >
            Get in touch
          </a>
        </nav>
      </Container>
    </header>
  );
}
