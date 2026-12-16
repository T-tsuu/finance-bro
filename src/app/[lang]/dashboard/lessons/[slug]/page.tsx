import { notFound } from "next/navigation";
import { LessonView } from "@/features/lessons/components/LessonView";
import { lessons, lessonBySlug } from "@/features/lessons/lib/lessons";

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const lesson = lessonBySlug[slug];
  if (!lesson) notFound();

  return <LessonView lesson={lesson} />;
}
