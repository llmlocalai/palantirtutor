import { notFound } from 'next/navigation';
import ActClient from '@/components/ActClient';
import { PageHead } from '@/components/PageHead';
import { appNames, fieldGuide, launcher, lesson, quest, questIndex, useCase } from '@/lib/content';
import type { Bi } from '@/lib/types';

export const dynamicParams = false;
export function generateStaticParams() { return quest().acts.map((a) => ({ act: a.id })); }
export async function generateMetadata({ params }: { params: Promise<{ act: string }> }) {
  const { act } = await params; const a = quest().acts.find((x) => x.id === act);
  return { title: a ? `Act ${a.n}: ${a.name.en}` : 'Quest' };
}
export default async function Page({ params }: { params: Promise<{ act: string }> }) {
  const { act: id } = await params;
  const acts = quest().acts; const i = acts.findIndex((a) => a.id === id);
  if (i < 0) notFound();
  const act = acts[i];
  const fg = fieldGuide(); const ls = launcher().sections;
  const uc = act.boss ? useCase(act.boss) : null;
  const unit = (x: string) => lesson(x) ?? lesson(x, 'playbook');
  const traps: Bi[] = act.main.flatMap((x) => unit(x)?.traps ?? []);
  return (
    <>
      <PageHead eyebrow={{ en: `Quest · Act ${act.n} of ${acts.length - 1}`, zh: `任务 · 第 ${act.n} 篇（共 ${acts.length - 1} 篇）` }} title={act.name} sub={act.goal} />
      <ActClient act={act} ix={questIndex()} names={appNames()} prev={acts[i - 1]} next={acts[i + 1]}
        field={act.field.map((f) => fg.find((c) => c.id === f)).filter((c): c is NonNullable<typeof c> => !!c).map((c) => ({ id: c.id, title: c.title }))}
        launcher={act.launcher.map((l) => ls.find((s) => s.id === l)).filter((s): s is NonNullable<typeof s> => !!s).map((s) => ({ id: s.id, name: s.name }))}
        boss={uc ? { id: uc.id, title: uc.title, summary: uc.summary } : null} traps={traps}
        capstones={(act.capstone ?? []).map((c) => ({ id: c, title: unit(c)?.title ?? { en: c, zh: c } }))} />
    </>
  );
}
