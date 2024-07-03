'use client';

import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { NestedKeyOf } from 'next-intl';
import { AppToggleData } from './AppToggle';

export const ValuableToggleData = (t: any): AppToggleData => ({
  defaultValue: GetAlphaPStatisticsSort.topPrice,
  ariaLabel: 'valuable toggle',
  options: [
    {
      label: t('price' as NestedKeyOf<IntlMessages['index']>),
      value: GetAlphaPStatisticsSort.topPrice,
    },
    {
      label: t('fee' as NestedKeyOf<IntlMessages['index']>),
      value: GetAlphaPStatisticsSort.topGeneratedFee,
    },
  ],
});
