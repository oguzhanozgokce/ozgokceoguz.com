'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { countVisits } from '@/lib/visits';

let countView: ReturnType<typeof countVisits> | undefined;

export function VisitCounter({ address }: { address: string }) {
  const pathname = usePathname();

  useEffect(() => {
    countView ??= countVisits(address);
    countView(pathname);
  }, [address, pathname]);

  return null;
}
