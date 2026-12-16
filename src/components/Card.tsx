import type { HTMLAttributes, ReactNode } from "react";

export function Card({
  className = "",
  children,
  ...props
}: HTMLAttributes<HTMLDivElement> & { children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border border-line bg-surface shadow-[var(--shadow-whisper)] ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && (
        <p className="mb-4 text-sm font-semibold tracking-wide text-muted uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="font-display text-[2rem] text-ink-strong sm:text-[3rem]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-lg leading-7 text-muted">{subtitle}</p>
      )}
    </div>
  );
}
