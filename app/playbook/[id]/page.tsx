import { notFound } from 'next/navigation';
import LessonClient, { type TrackInfo } from '@/components/LessonClient';
import { appNames, lesson, lessonMetas } from '@/lib/content';

const TRACK: TrackInfo = { base: '/playbook/', icon: '🏗️', name: { en: "Builder's Playbook", zh: '构建者手册' }, unit: { en: 'Chapter', zh: '第' }, nextHref: '/apps/', nextLabel: { en: 'Continue to the app atlas', zh: '继续浏览应用图鉴' } };

export const dynamicParams = false;
export function generateStaticParams() {
  const ids = lessonMetas('playbook').map((l) => ({ id: l.id }));
  return ids.length ? ids : [{ id: 'none' }];
}
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id, 'playbook');
  return { title: l ? `${l.order}. ${l.title.en}` : 'Playbook' };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const l = lesson((await params).id, 'playbook');
  if (!l) notFound();
  return <LessonClient lesson={l} names={appNames()} all={lessonMetas('playbook')} track={TRACK} />;
}
