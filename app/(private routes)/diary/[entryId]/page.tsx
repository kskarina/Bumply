import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from '@tanstack/react-query';
import { fetchDiaryNotes } from '@/lib/api/serverApi';
import { DIARY_NOTES_PER_PAGE } from '@/lib/constants';
import DiaryContentClient from '@/components/DiaryContent/DiaryContent.client';
import css from './DiaryEntryPage.module.css';

interface DiaryEntryPageProps {
  params: Promise<{ entryId: string }>;
}

// Окрема сторінка запису для мобілки/планшета
const DiaryEntryPage = async ({ params }: DiaryEntryPageProps) => {
  const { entryId } = await params;

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: ['diaryEntries'],
    queryFn: ({ pageParam }) =>
      fetchDiaryNotes({
        page: pageParam,
        limit: DIARY_NOTES_PER_PAGE,
        sortOrder: 'desc',
      }),
    initialPageParam: 1,
    getNextPageParam: lastPage =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });

  return (
    <div className={css.entry} data-entry-id={entryId}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <DiaryContentClient />
      </HydrationBoundary>
    </div>
  );
};

export default DiaryEntryPage;
