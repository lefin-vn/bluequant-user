'use client';

import { NestedKeyOf } from 'next-intl';
import { AppToggleData } from './AppToggle';

export enum BotAlphaValue {
  Bot = 'bot',
  Alpha = 'alpha',
}

export const BotAlphaToggleData = (t: any): AppToggleData => ({
  defaultValue: BotAlphaValue.Bot,
  ariaLabel: 'bot alpha toggle',
  options: [
    {
      label: t('bot' as NestedKeyOf<IntlMessages['index']>),
      value: BotAlphaValue.Bot,
    },
    {
      label: t('alpha' as NestedKeyOf<IntlMessages['index']>),
      value: BotAlphaValue.Alpha,
    },
  ],
});
