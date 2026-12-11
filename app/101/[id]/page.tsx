import { notFound } from 'next/navigation';
import LessonClient from '@/components/LessonClient';
import { appNames, lesson, lessonMetas } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return lessonMetas().map((l) => ({ id: l.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  return { title: l ? `${l.order}. ${l.title.en}` : 'Lesson' };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id);
  if (!l) notFound();
  return <LessonClient lesson={l} names={appNames()} all={lessonMetas()} />;
}
