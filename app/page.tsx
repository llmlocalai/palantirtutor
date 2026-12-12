import HomeClient from '@/components/HomeClient';
import { appMetas, cardIndex, categories, lessonMetas, quest, questIndex, useCases } from '@/lib/content';

export default function Page() {
  return <HomeClient lessons={lessonMetas()} apps={appMetas()} cats={categories()} cards={cardIndex().map((c) => c.id)} useCases={useCases().length} acts={quest().acts} ix={questIndex()} />;
}
