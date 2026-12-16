"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowRight, Layers, BookOpen, MessagesSquare, GraduationCap } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useDict, useI18n } from "@/lib/i18n/DictionaryProvider";
import { localePath } from "@/lib/i18n/types";

gsap.registerPlugin(ScrollTrigger);

function Reveal({
  children,
  className = "",
  delay = 0,
  rotate = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  rotate?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !ref.current) return;
    const element = ref.current;
    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { y: 64, opacity: 0, rotateX: rotate ? 8 : 0 },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 0.9,
          delay,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        },
      );
    }, element);
    return () => context.revert();
  }, [reduced, delay, rotate]);

  return (
    <div
      ref={ref}
      className={className}
      style={reduced ? undefined : { willChange: "transform, opacity" }}
    >
      {children}
    </div>
  );
}

const isoCards = [
  { key: "toolOne" as const, icon: Layers, value: "01" },
  { key: "toolTwo" as const, icon: BookOpen, value: "02" },
  { key: "toolThree" as const, icon: MessagesSquare, value: "03" },
];

export function LandingPage() {
  const { locale } = useI18n();
  const dict = useDict();
  const l = dict.landing;

  return (
    <main className="overflow-hidden">
      {/* HERO */}
      <section className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col items-center justify-center px-5 pb-20 pt-24 text-center sm:px-8">
        <Reveal>
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <span className="size-1.5 rounded-full bg-[#3ba55d]" />
            {l.badge}
          </span>
        </Reveal>

        <Reveal delay={0.08}>
          <h1 className="font-display mt-7 max-w-5xl text-[2.75rem] text-ink-strong sm:text-6xl lg:text-[5rem]">
            {l.heroTitle}
          </h1>
        </Reveal>

        <Reveal delay={0.16}>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            {l.heroSubtitle}
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink size="lg" href={localePath(locale, "dashboard")}>
              {l.ctaPrimary} <ArrowRight size={18} />
            </ButtonLink>
            <ButtonLink
              size="lg"
              variant="secondary"
              href={localePath(locale, "dashboard/lessons")}
            >
              {l.ctaSecondary}
            </ButtonLink>
          </div>
        </Reveal>

        {/* Floating glass preview */}
        <Reveal delay={0.34} rotate className="mt-20 w-full">
          <div
            className="relative mx-auto max-w-3xl"
            style={{ perspective: "1200px" }}
          >
            <div className="glass absolute -left-6 -top-6 hidden h-40 w-40 rounded-3xl sm:block" />
            <div className="glass absolute -bottom-8 -right-4 hidden h-32 w-32 rounded-3xl sm:block" />
            <div className="glass relative rounded-[2rem] p-6 text-start shadow-[var(--shadow-standard)] sm:p-9">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-ink">{l.floatingCardTitle}</p>
                  <p className="mt-1 text-xs text-muted">{l.floatingCardNote}</p>
                </div>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">
                  {dict.common.tools}
                </span>
              </div>
              <div className="mt-8 flex items-end justify-between gap-6">
                <div>
                  <p className="text-xs uppercase tracking-wide text-faint">
                    {l.floatingCardLabel}
                  </p>
                  <p className="font-display mt-1 text-4xl text-ink-strong sm:text-5xl">
                    {l.floatingCardValue}
                  </p>
                </div>
                <div className="hidden items-end gap-1.5 sm:flex">
                  {[38, 52, 46, 68, 60, 84, 78, 100].map((height, index) => (
                    <span
                      key={index}
                      className="w-3 rounded-t-full bg-ink-strong/10"
                      style={{ height }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-16 flex items-center gap-2 text-xs text-faint">
            <ArrowDown size={14} /> {l.scroll}
          </div>
        </Reveal>
      </section>

      {/* TOOLS — isometric grid */}
      <section className="mx-auto max-w-7xl px-5 py-32 sm:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
              {l.toolsEyebrow}
            </p>
            <h2 className="font-display text-4xl text-ink-strong sm:text-[3rem]">
              {l.toolsTitle}
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted">{l.toolsSubtitle}</p>
          </div>
        </Reveal>

        <div className="mt-24 flex justify-center" style={{ perspective: "1400px" }}>
          <div className="iso-grid grid w-full max-w-4xl gap-5 sm:grid-cols-3">
            {isoCards.map((card, index) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.key} delay={index * 0.1} rotate>
                  <div className="glass min-h-56 rounded-3xl p-7">
                    <div className="flex items-start justify-between">
                      <Icon size={26} className="text-ink" />
                      <span className="font-mono text-xs text-faint">{card.value}</span>
                    </div>
                    <h3 className="mt-14 text-xl font-semibold text-ink-strong">
                      {l[card.key]}
                    </h3>
                    <div className="mt-4 h-1.5 w-16 rounded-full bg-ink-strong/15" />
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* LESSONS */}
      <section className="border-y border-line bg-surface py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted">
                {l.lessonsEyebrow}
              </p>
              <h2 className="font-display text-4xl text-ink-strong sm:text-[3rem]">
                {l.lessonsTitle}
              </h2>
              <p className="mt-5 text-lg leading-8 text-muted">{l.lessonsSubtitle}</p>
              <div className="mt-8">
                <ButtonLink variant="secondary" href={localePath(locale, "dashboard/lessons")}>
                  {l.ctaSecondary}
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <div className="relative flex flex-col gap-4" style={{ perspective: "1000px" }}>
            {[0, 1, 2].map((index) => (
              <Reveal key={index} delay={index * 0.1} rotate>
                <div
                  className="glass rounded-2xl px-6 py-5"
                  style={{ transform: `translateX(${index * 18}px)` }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-ink">
                      {dict.common.chapter} {index + 1}
                    </span>
                    <span className="size-2 rounded-full bg-ink-strong/20" />
                  </div>
                  <div className="mt-4 h-1.5 w-3/4 rounded-full bg-ink-strong/10" />
                  <div className="mt-2 h-1.5 w-1/2 rounded-full bg-ink-strong/10" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GLOSSARY + TEACHER */}
      <section className="mx-auto max-w-7xl px-5 py-32 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-line bg-surface p-9 shadow-[var(--shadow-whisper)]">
              <MessagesSquare size={28} className="text-ink" />
              <div className="mt-20">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  {l.glossaryEyebrow}
                </p>
                <h2 className="font-display text-3xl text-ink-strong">{l.glossaryTitle}</h2>
                <p className="mt-4 leading-7 text-muted">{l.glossarySubtitle}</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="flex h-full flex-col justify-between rounded-[2rem] border border-line bg-surface p-9 shadow-[var(--shadow-whisper)]">
              <GraduationCap size={28} className="text-ink" />
              <div className="mt-20">
                <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted">
                  {l.teacherEyebrow}
                </p>
                <h2 className="font-display text-3xl text-ink-strong">{l.teacherTitle}</h2>
                <p className="mt-4 leading-7 text-muted">{l.teacherSubtitle}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-32 sm:px-8">
        <Reveal>
          <div className="glass relative overflow-hidden rounded-[2.5rem] px-8 py-20 text-center">
            <h2 className="font-display text-4xl text-ink-strong sm:text-5xl">
              {l.finalTitle}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{l.finalSubtitle}</p>
            <div className="mt-9">
              <ButtonLink size="lg" href={localePath(locale, "dashboard/tools")}>
                {l.finalCta} <ArrowRight size={18} />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
