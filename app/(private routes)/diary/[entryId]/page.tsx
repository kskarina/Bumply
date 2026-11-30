import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import DiaryContentClient from '@/components/DiaryContent/DiaryContent.client';
import css from './DiaryEntryPage.module.css';
import { getDiaryQueryOptions } from '@/lib/queries/diaryQueries';

interface DiaryEntryPageProps {
  params: Promise<{ entryId: string }>;
}

const DiaryEntryPage = async ({ params }: DiaryEntryPageProps) => {
  const { entryId } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery(getDiaryQueryOptions());

  return (
    <div className={css.entry} data-entry-id={entryId}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <DiaryContentClient />
      </HydrationBoundary>
    </div>
  );
};

export default DiaryEntryPage;
