'use client';

import { useSelectedLayoutSegment } from 'next/navigation';
import { ComponentProps } from 'react';
import { IntLink } from '../navigation';

export function NavigationLink({
  href,
  ...rest
}: ComponentProps<typeof IntLink>) {
  const selectedLayoutSegment = useSelectedLayoutSegment();
  const pathname = selectedLayoutSegment ? `/${selectedLayoutSegment}` : '/';
  const isActive = pathname === href;

  return (
    <IntLink
      aria-current={isActive ? 'page' : undefined}
      href={href}
      {...rest}
    />
  );
}
