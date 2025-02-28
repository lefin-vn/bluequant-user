'use client';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { TitleDocumentPage } from '@/components/typography';
import { Box, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';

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

export const RiskNoticeComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout background={'#FFFFFF'}>
      <BreadCrumbsNav />
      <TitleDocumentPage>{t('risk_notice')}</TitleDocumentPage>
      <Container>
        <p
          style={{
            marginBottom: '24px',
            marginTop: '8px',
            textAlign: 'justify',
          }}
        >
          {t('risk_notice_content')}
        </p>
      </Container>
    </DefaultLayout>
  );
};
