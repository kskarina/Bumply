'use client';

import { useEffect, useState, startTransition } from 'react';
import { useRouter } from 'next/navigation';
import Loader from '@/components/Loader/Loader';

import css from './AuthLayout.module.css';

interface AuthLayoutProps {
  children: React.ReactNode;
}

// Сторінки входу і реєстрації — без меню і хлібних крихт
export default function AuthLayout({ children }: AuthLayoutProps) {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    router.refresh();

    startTransition(() => {
      setLoading(false);
    });
  }, [router]);

  return (
    <main className={css.authMain}>{loading ? <Loader /> : children}</main>
  );
}
