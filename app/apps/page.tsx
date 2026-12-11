import AppsClient from '@/components/AppsClient';
import { PageHead } from '@/components/PageHead';
import { appMetas, categories } from '@/lib/content';

export const metadata = { title: 'App atlas' };
export default function Page() {
  const apps = appMetas();
  return (
    <>
      <PageHead eyebrow={{ en: 'Step 2', zh: '第 2 步' }} title={{ en: `App atlas: all ${apps.length} Palantir apps`, zh: `应用图鉴：全部 ${apps.length} 个 Palantir 应用` }} sub={{ en: 'Each app gets an everyday analogy, what it is, how it works, where it sits in the flow, screenshots, when not to use it, its Databricks and other equivalents, a story, pitfalls, flashcards and checks.', zh: '每个应用都有生活化类比、定义、工作原理、在流程中的位置、截图、何时不该用、对应的 Databricks 及其他工具、案例故事、常见误区、抽认卡和测验。' }} />
      <AppsClient apps={apps} cats={categories()} />
    </>
  );
}
