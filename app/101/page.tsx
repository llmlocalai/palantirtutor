import Lessons101 from '@/components/Lessons101';
import { PageHead } from '@/components/PageHead';
import { appNames, lessonMetas } from '@/lib/content';

export const metadata = { title: 'Palantir 101' };
export default function Page() {
  const ls = lessonMetas();
  return (
    <>
      <PageHead eyebrow={{ en: 'Step 1', zh: '第 1 步' }} title={{ en: 'Palantir 101', zh: 'Palantir 入门 101' }} sub={{ en: `${ls.length} bilingual lessons that build the whole picture: what Palantir is, the Ontology, how the platform is laid out, getting data in, modeling the business, building apps, analytics, AIP, models, security and delivery, competitors, and taking a use case to production.`, zh: `${ls.length} 节双语课程，循序构建完整认知：Palantir 是什么、本体、平台布局、数据接入、业务建模、应用构建、分析、AIP、模型、安全与交付、竞品对比，以及把用例推向生产。` }} />
      <Lessons101 lessons={ls} names={appNames()} />
    </>
  );
}
