'use client';

import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AlphaSort, AlphaStatus } from '@/dto/alpha-dto/alpha.enum';
import { Sort } from '@/dto/common.dto';
import { SxProps, Typography, styled } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { DefaultLayout } from '../layout/DefaultLayout';
import { IThemeCustom } from '../theme/theme';

export const TextTitleListPage = styled(Typography)(({ theme }) => ({
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    ...(theme as IThemeCustom).typography.h5,
    marginBottom: 4,
  } as SxProps,
})) as typeof Typography;

export const AlphaMarketplacesComponent = () => {
  const t = useTranslations('index');

  const searchParams = useSearchParams();
  const searchParamsSortBy = searchParams?.get('sortBy');

  const orderBy = searchParamsSortBy
    ? searchParamsSortBy
    : AlphaSort.topReturns;
  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <TextTitleListPage variant='h3' component='h1'>
            {t('alpha_marketplace')}
          </TextTitleListPage>
          <AlphaListShare
            params={{
              status: AlphaStatus.APPROVE,
              page: 0,
              take: 12,
              orderBy: orderBy,
              sortBy: Sort.DESC,
              isSelling: true,
              isMinted: true,
            }}
            enableFilterStatus={false}
          />
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
