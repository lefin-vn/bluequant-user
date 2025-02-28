'use client';
import { Box, styled } from '@mui/material';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { useTranslations } from 'next-intl';

const TitleAboutUs = styled('h1')(({ theme }) => ({
  textAlign: 'center',
  marginTop: 120,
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
}));

export const AboutUsComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout background={'#FFFFFF'}>
      <BreadCrumbsNav />
      <TitleAboutUs>{t('title_about_us')}</TitleAboutUs>
      <Container>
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
