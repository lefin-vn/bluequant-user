'use client';

import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { NestedKeyOf } from 'next-intl';
import { AppToggleData } from './AppToggle';

export const TopAuthorToggleData = (t: any): AppToggleData => ({
  defaultValue: GetAlphaPStatisticsSort.topPrice,
  ariaLabel: 'top author toggle',
  options: [
    {
      label: t('trending' as NestedKeyOf<IntlMessages['index']>),
      value: GetAlphaPStatisticsSort.topPrice,
    },
    {
      label: t('top' as NestedKeyOf<IntlMessages['index']>),
      value: GetAlphaPStatisticsSort.topGeneratedFee,
    },
  ],
});
