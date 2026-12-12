import Lessons101 from '@/components/Lessons101';
import { PageHead } from '@/components/PageHead';
import { appNames, lessonMetas } from '@/lib/content';

export const metadata = { title: "Builder's Playbook" };
export default function Page() {
  const ls = lessonMetas('playbook');
  return (
    <>
      <PageHead eyebrow={{ en: 'Step 2', zh: '第 2 步' }} title={{ en: "The Builder's Playbook", zh: '构建者手册' }} sub={{ en: `${ls.length} chapters on how Palantir builders think and work: the build logic behind the platform, how to design the Ontology, where logic and AI belong, how to build the app, and how to take it to a production-ready product.`, zh: `${ls.length} 章，讲清 Palantir 构建者的思考与工作方式：平台背后的构建逻辑、如何设计本体、逻辑与 AI 应放在哪里、如何构建应用，以及如何把它做成可上生产的产品。` }} />
      <Lessons101 lessons={ls} names={appNames()} base="/playbook/" />
    </>
  );
}
