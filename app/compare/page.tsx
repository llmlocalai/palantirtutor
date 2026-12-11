import CompareClient from '@/components/CompareClient';
import { PageHead } from '@/components/PageHead';
import { appNames, compare } from '@/lib/content';

export const metadata = { title: 'Compare platforms' };
export default function Page() {
  return (
    <>
      <PageHead eyebrow={{ en: 'Step 4', zh: '第 4 步' }} title={{ en: 'Palantir vs Databricks, UiPath, Snowflake and the rest', zh: 'Palantir 与 Databricks、UiPath、Snowflake 等对比' }} sub={{ en: 'An honest map of the landscape: what each platform is at its core, where they overlap, where each is strongest, and how they are often used together.', zh: '一张诚实的全景图：每个平台的核心定位、重叠之处、各自最擅长的领域，以及它们常见的协同方式。' }} />
      <CompareClient data={compare()} names={appNames()} />
    </>
  );
}
