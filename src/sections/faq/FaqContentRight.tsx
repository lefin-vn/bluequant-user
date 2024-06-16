'use client';

import { AppCollapse } from '@/components/Collapse';
import { SxProps, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const ContentRight = styled('div')(({ theme }) => ({
  width: 551,
  fontSize: 14,
  marginTop: -49,
  marginBottom: 120,
  [theme.breakpoints.down('sm')]: {
    marginTop: 40,
    marginBottom: 0,
    width: `100%`,
  } as SxProps,
}));

export function FaqContentRight() {
  const t = useTranslations('index');

  return (
    <ContentRight>
      <AppCollapse disableUnderline text={t('an_alpha_is')}>
        {t('what_is_an_alpha')}
      </AppCollapse>
      <AppCollapse>{t('how_do_researchers')}</AppCollapse>
      <AppCollapse>{t('how_can_users')}</AppCollapse>
      <AppCollapse>{t('how_do_alphas_generate_fees')}</AppCollapse>
      <AppCollapse>{t('how_do_users_buy_an_alpha')}</AppCollapse>
      <AppCollapse>{t('what_are_special_about_bluequannt')}</AppCollapse>
      <AppCollapse>{t('what_if_research_create')}</AppCollapse>
      <AppCollapse>{t('why_is_nft_use_for_this_modal')}</AppCollapse>
    </ContentRight>
  );
}
