import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import DiaryContentClient from '@/components/DiaryContent/DiaryContent.client';
import { getDiaryQueryOptions } from '@/lib/queries/diaryQueries';

export default async function DiaryPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery(getDiaryQueryOptions());

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DiaryContentClient />
    </HydrationBoundary>
  );
}
