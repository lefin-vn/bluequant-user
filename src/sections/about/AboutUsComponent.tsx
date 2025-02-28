'use client';
import { Box, styled } from '@mui/material';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { useTranslations } from 'next-intl';
import { TitleDocumentPage } from '@/components/typography';

const Container = styled('div')(({ theme }) => ({
  margin: 'auto',
  maxWidth: '1110px',
  width: '100%',

  marginBottom: 120,
}));

export const AboutUsComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout background={'#FFFFFF'}>
      <BreadCrumbsNav />
      <TitleDocumentPage>{t('title_about_us')}</TitleDocumentPage>
      <Container sx={{ marginTop: '40px' }}>
        <Box
          sx={{
            textAlign: 'justify',
          }}
          dangerouslySetInnerHTML={{
            __html: t.raw('about_us_content'),
          }}
        />
      </Container>
    </DefaultLayout>
  );
};
