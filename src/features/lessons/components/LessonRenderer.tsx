"use client";

import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { slugifyHeading } from "../lib/lessons";

function textOf(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(textOf).join("");
  if (children && typeof children === "object" && "props" in children) {
    return textOf((children as { props: { children?: React.ReactNode } }).props.children);
  }
  return "";
}

const components: Components = {
  h2: ({ children }) => (
    <h2
      id={slugifyHeading(textOf(children))}
      className="mt-12 mb-5 scroll-mt-24 text-2xl font-semibold tracking-tight text-ink-strong first:mt-0"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-8 mb-3 text-lg font-semibold text-ink">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="my-4 text-[17px] leading-8 text-emphasis">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-5 list-disc space-y-2 ps-6 text-[17px] leading-7 text-emphasis marker:text-faint">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="my-5 list-decimal space-y-2 ps-6 text-[17px] leading-7 text-emphasis marker:text-faint">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="ps-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-semibold text-ink-strong">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-muted">{children}</em>,
  a: ({ href, children }) => (
    <a href={href} className="text-link underline decoration-input underline-offset-2">
      {children}
    </a>
  ),
  table: ({ children }) => (
    <div className="my-8 overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-surface-muted">{children}</thead>,
  th: ({ children }) => (
    <th className="border-b border-line px-4 py-3 text-start font-semibold text-ink">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-line px-4 py-3 text-ink">{children}</td>
  ),
  blockquote: ({ children }) => (
    <blockquote className="my-6 border-s-4 border-line ps-5 text-muted italic">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-line" />,
};

export function LessonRenderer({ markdown }: { markdown: string }) {
  return (
    <div dir="auto">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
