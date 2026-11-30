import 'server-only';

import { infiniteQueryOptions } from '@tanstack/react-query';
import { fetchDiaryNotes } from '@/lib/api/serverApi';
import { DIARY_NOTES_PER_PAGE } from '@/lib/constants';

export const getDiaryQueryOptions = () =>
  infiniteQueryOptions({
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
