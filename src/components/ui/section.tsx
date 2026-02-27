import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-16 md:py-24 animate-pop-in", className)}>
      <div className="container">{children}</div>
    </section>
  );
}

type SectionTextProps = {
  className?: string;
  children: ReactNode;
};

export function SectionTitle({ className, children }: SectionTextProps) {
  return (
    <h2
      className={cn(
        "mb-4 text-center font-headline text-4xl font-bold text-primary md:text-5xl",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function SectionDescription({ className, children }: SectionTextProps) {
  return (
    <div
      className={cn(
        "mx-auto mb-12 max-w-3xl text-center text-lg text-foreground/80",
        className
      )}
    >
      {children}
    </div>
  );
}
