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
      <AppCollapse disableUnderline text={t('answer_an_alpha_is')}>
        {t('content_question_what_is')}
      </AppCollapse>
      <AppCollapse>{t('content_question_how_do_researchers')}</AppCollapse>
      <AppCollapse>{t('content_question_how_can_users')}</AppCollapse>
      <AppCollapse>{t('content_question_how_do_alphas')}</AppCollapse>
      <AppCollapse>{t('content_question_how_do_users')}</AppCollapse>
      <AppCollapse>{t('content_question_what_are_special')}</AppCollapse>
      <AppCollapse>{t('content_question_what_if')}</AppCollapse>
      <AppCollapse>{t('content_question_why_is')}</AppCollapse>
    </ContentRight>
  );
}
