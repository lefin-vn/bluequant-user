'use client';
import { Box, styled, Typography } from '@mui/material';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { useTranslations } from 'next-intl';

const TitleTermPolicy = styled(Typography)(({ theme }) => ({
  textAlign: 'center',
  marginTop: 60,
  ...(theme as any).typography.h3,
  color: (theme as any).palette.primary.main,
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    textAlign: 'center',
    marginTop: 80,
  },
}));

const Container = styled('div')(({ theme }) => ({
  margin: 'auto',
  maxWidth: 800,
  width: '100%',
  padding: '0 16px',
  marginBottom: 120,
  marginTop: 40,
}));

const H2Styled = styled('h2')({
  fontSize: '18px',
  marginBottom: '0',
  marginTop: '0',
});

const H3Styled = styled('h3')({
  fontSize: '16px',
  marginBottom: '8px',
  marginTop: '8px',
});

const UlStyled = styled('ul')({
  marginTop: 8,
  marginBottom: 24,
  display: 'flex',
  flexDirection: 'column',
  gap: 8,
});

export const TermPolicyComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout background={'#FFFFFF'}>
      <BreadCrumbsNav />
      <TitleTermPolicy>{t('title_term_policy')}</TitleTermPolicy>
      <Container>
        <p>
          <H2Styled>{t('term_policy_introduction')}</H2Styled>
          <p style={{ marginBottom: '24px', marginTop: '8px' }}>
            {t('term_policy_content_introduction')}
          </p>

          <H2Styled>{t('term_policy_definitions')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_definitions'),
            }}
          />

          <H2Styled>{t('term_policy_account_registration')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_account_registration'),
            }}
          />
          <H2Styled>{t('term_policy_services')}</H2Styled>
          <H3Styled>{t('term_policy_trading_automation')}</H3Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_trading_automation'),
            }}
          />

          <H3Styled>{t('term_policy_alpha_marketplace')}</H3Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_alpha_marketplace'),
            }}
          />

          <H3Styled>{t('term_policy_fees')}</H3Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_fees'),
            }}
          />

          <H2Styled>{t('term_policy_payment_withdrawal')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_payment_withdrawal'),
            }}
          />

          <H2Styled>{t('term_policy_user_responsibilities')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_user_responsibilities'),
            }}
          />

          <H2Styled>{t('term_policy_intellectual_property')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_intellectual_property'),
            }}
          />

          <H2Styled>{t('term_policy_security_privacy')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_security_privacy'),
            }}
          />

          <H2Styled>{t('term_policy_disclaimer_risk_acknowledgment')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw(
                'term_policy_content_disclaimer_risk_acknowledgment'
              ),
            }}
          />

          <H2Styled>{t('term_policy_termination_suspension')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_termination_suspension'),
            }}
          />

          <H2Styled>{t('term_policy_amendments_to_terms')}</H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_amendments_to_terms'),
            }}
          />

          <H2Styled>
            {t('term_policy_governing_law_dispute_resolution')}
          </H2Styled>
          <UlStyled
            dangerouslySetInnerHTML={{
              __html: t.raw(
                'term_policy_content_governing_law_and_dispute_resolution'
              ),
            }}
          />

          <H2Styled>{t('term_policy_contact_information')}</H2Styled>
          <Box
            dangerouslySetInnerHTML={{
              __html: t.raw('term_policy_content_contact_information'),
            }}
          />
        </p>
      </Container>
    </DefaultLayout>
  );
};
