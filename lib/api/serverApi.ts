import { cookies } from 'next/headers';
import type { AxiosResponse } from 'axios';
// На сервері відносна адреса /api не працює, тому йдемо напряму на бекенд
import { api } from '@/app/api/api';
import type { ListParams } from '@/types/common';
import type { DiaryNotesResponse } from '@/types/diary';

async function getCookieHeader() {
  const cookieStore = await cookies();
  return { Cookie: cookieStore.toString() };
}

export async function checkSession(): Promise<AxiosResponse> {
  return api.get('/auth/session', {
    headers: await getCookieHeader(),
  });
}

export async function fetchDiaryNotes(
  params: ListParams = {}
): Promise<DiaryNotesResponse> {
  const { data } = await api.get<DiaryNotesResponse>('/diary', {
    params,
    headers: await getCookieHeader(),
  });
  return data;
}
