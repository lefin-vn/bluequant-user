'use client';

import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/alpha.enum';
import { SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { Sort } from '@/dto/common.dto';

const TextTitle = styled(Typography)(({ theme }) => ({
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 4,
  } as SxProps,
})) as typeof Typography;

export const AlphaMarketplacesComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitle variant='h3' component='h1'>
            {t('alpha_marketplace')}
          </TextTitle>
          <AlphaListShare
            params={{
              // status: undefined,
              page: 0,
              take: 12,
              orderBy: GetAlphaPStatisticsSort.topReturns as any,
              sortBy: Sort.DESC,
              creatorId: undefined,
              ownerId: undefined,
              isSelling: true,
              // isMinted: true,
            }}
          />
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
