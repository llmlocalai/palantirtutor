import { notFound } from 'next/navigation';
import AppClient from '@/components/AppClient';
import AppStub from '@/components/AppStub';
import { app, appMetas, appNames, categories, docsPathOf, launcherRefs } from '@/lib/content';

export const dynamicParams = false;
export function generateStaticParams() { return appMetas().map((a) => ({ id: a.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  return { title: appMetas().find((m) => m.id === id)?.name ?? 'App' };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const id = (await params).id;
  const metas = appMetas(); const i = metas.findIndex((m) => m.id === id);
  if (i < 0) notFound();
  const a = app(id); const cat = categories().find((c) => c.id === metas[i].category);
  if (!a) return <AppStub meta={metas[i]} cat={cat} docs={`https://www.palantir.com${docsPathOf(id) ?? '/docs/foundry/'}`} />;
  return <AppClient app={a} meta={metas} cat={cat} names={appNames()} prev={metas[i - 1]} next={metas[i + 1]} launch={launcherRefs()[id]} />;
}
