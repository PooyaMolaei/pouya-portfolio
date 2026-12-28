import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

/** Centres content and applies the page's horizontal padding. */
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div
      className={`mx-auto max-w-[1200px] px-[clamp(20px,5vw,40px)] ${className}`}
    >
      {children}
    </div>
  );
}
