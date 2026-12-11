import AppMap from '@/components/AppMap';
import { PageHead } from '@/components/PageHead';
import { appMetas, categories } from '@/lib/content';

export const metadata = { title: 'App map' };
export default function Page() {
  return (
    <>
      <PageHead eyebrow={{ en: 'Reference', zh: '参考' }} title={{ en: 'How every app connects', zh: '所有应用如何相互连接' }} sub={{ en: 'Apps are grouped by family. A line means one app page lists the other as closely related (feeds it, is fed by it, or is the alternative for the same job).', zh: '应用按类别分组。连线表示一个应用页面把另一个列为紧密相关（为其提供数据、从其获取数据，或是同一任务的替代方案）。' }} />
      <AppMap apps={appMetas()} cats={categories()} />
    </>
  );
}
