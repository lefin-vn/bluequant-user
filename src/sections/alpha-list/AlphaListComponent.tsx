'use client';

import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import {
  AlphaStatus,
  GetAlphaPStatisticsSort,
} from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';
import { AlphaListBreadCrumbsNav } from './AlphaListBreadCrumbsNav';
import { Sort } from '@/dto/common.dto';

const TextTitle = styled(Typography)(({ theme }) => ({
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 4,
  } as SxProps,
})) as typeof Typography;

export const AlphaListComponent = () => {
  const t = useTranslations('index');

  return (
    <DefaultLayout>
      <AlphaListBreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitle variant='h3' component='h1'>
            {t('alpha_list')}
          </TextTitle>
          <AlphaListShare
            params={{
              status: AlphaStatus.APPROVE,
              page: 0,
              take: 12,
              orderBy: GetAlphaPStatisticsSort.topReturns as any,
              sortBy: Sort.DESC,
              creatorId: undefined,
              ownerId: undefined,
              isForSale: true,
            }}
          />
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
