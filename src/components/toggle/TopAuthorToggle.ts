'use client';

import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { NestedKeyOf } from 'next-intl';
import { AppToggleData } from './AppToggle';

export const TopAuthorToggleData = (t: any): AppToggleData => ({
  defaultValue: AlphaSort.topPrice,
  ariaLabel: 'top author toggle',
  options: [
    {
      label: t('trending' as NestedKeyOf<IntlMessages['index']>),
      value: AlphaSort.topPrice,
    },
    {
      label: t('top' as NestedKeyOf<IntlMessages['index']>),
      value: AlphaSort.topGeneratedFee,
    },
  ],
});
