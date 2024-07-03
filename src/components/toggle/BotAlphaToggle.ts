'use client';

import { NestedKeyOf } from 'next-intl';
import { AppToggleData } from './AppToggle';

export const BotAlphaToggleData = (t: any): AppToggleData => ({
  defaultValue: 'bot',
  ariaLabel: 'bot alpha toggle',
  options: [
    {
      label: t('bot' as NestedKeyOf<IntlMessages['index']>),
      value: 'bot',
    },
    {
      label: t('alpha' as NestedKeyOf<IntlMessages['index']>),
      value: 'alpha',
    },
  ],
});
