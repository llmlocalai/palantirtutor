import { notFound } from 'next/navigation';
import UseCaseClient from '@/components/UseCaseClient';
import { appNames, useCase, useCases } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { const u = useCases(); return u.length ? u.map((x) => ({ id: x.id })) : [{ id: 'none' }]; }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) { return { title: useCase((await params).id)?.title.en ?? 'Use case' }; }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const u = useCase((await params).id);
  if (!u) notFound();
  return <UseCaseClient uc={u} names={appNames()} />;
}
