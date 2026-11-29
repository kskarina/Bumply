import { cookies } from 'next/headers';
import type { AxiosResponse } from 'axios';
// На сервері відносна адреса /api не працює, тому йдемо напряму на бекенд
import { api } from '@/app/api/api';

export async function checkSession(): Promise<AxiosResponse> {
  const cookieStore = await cookies();

  const res = await api.get('/auth/session', {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });
  return res;
}
