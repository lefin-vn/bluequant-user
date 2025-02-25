'use client';

import { AppCollapse } from '@/components/Collapse';
import { SxProps, styled } from '@mui/material';
import { useTranslations } from 'next-intl';

const ContentRight = styled('div')(({ theme }) => ({
  width: '100%',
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
      {/* <AppCollapse disableUnderline text={t('an_alpha_is')}>
        {t('what_is_an_alpha')}
      </AppCollapse>
      <AppCollapse>{t('how_do_researchers')}</AppCollapse>
      <AppCollapse>{t('how_can_users')}</AppCollapse>
      <AppCollapse>{t('how_do_alphas_generate_fees')}</AppCollapse>
      <AppCollapse>{t('how_do_users_buy_an_alpha')}</AppCollapse>
      <AppCollapse>{t('what_are_special_about_bluequannt')}</AppCollapse>
      <AppCollapse>{t('what_if_research_create')}</AppCollapse>
      <AppCollapse>{t('why_is_nft_use_for_this_modal')}</AppCollapse>  */}
      <AppCollapse disableUnderline text={t('bluequants_is')}>
        {t('what_is_bluequants')}
      </AppCollapse>
      <AppCollapse text={t('unlike_traditional_copy_trading_platforms')}>
        {t('how_does_differ_from_other ')}
      </AppCollapse>
      <AppCollapse text={t.raw('faq_content_how_do_I_start')}>
        {t('how_do_I_start')}
      </AppCollapse>
      <AppCollapse text={t('if_you_are_a_researcher')}>
        {t('can_I_create_my _own_trading_algorithm')}
      </AppCollapse>
      <AppCollapse text={t('coding_knowledge_is_not_required')}>
        {t('do_I_need_coding_experience')}
      </AppCollapse>
      <AppCollapse text={t('the_alpha_marketplace_is')}>
        {t('how_does_the_alpha_marketplace_work')}
      </AppCollapse>
      <AppCollapse text={t.raw('faq_content_what_are_the_key_benefits')}>
        {t('what_are_the_key_benefits')}
      </AppCollapse>
      <AppCollapse text={t('the_platform_primarily')}>
        {t('what_markets_can_I_trade')}
      </AppCollapse>
      <AppCollapse text={t('bluequants_operates')}>
        {t('how_much_does_it_cost')}
      </AppCollapse>
      <AppCollapse text={t('all_fees_are_transparently_displayed')}>
        {t('are_there_any_hidden_cost')}
      </AppCollapse>
      <AppCollapse text={t('users_can_withdraw_any_time')}>
        {t('can_I_withdraw')}
      </AppCollapse>
    </ContentRight>
  );
}
