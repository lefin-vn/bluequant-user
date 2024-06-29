'use client';

import { AuthorCard } from '@/components/card/AuthorCard';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { EmptyData } from '@/components/EmptyData';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { AuthorData } from '@/data/author-data';
import { GetBotPStatisticsSort } from '@/dto/bot-dto/get-bot-performance-statistics-dto';
import { useFetchBotList } from '@/hooks/fetch/use-fetch-bot-list';
import { getBotSlice } from '@/redux/slices/bot-slice';
import { useAppSelector } from '@/redux/store';
import {
  Box,
  Grid,
  Hidden,
  MenuItem,
  Select,
  Stack,
  SxProps,
  Theme,
  Typography,
  styled,
  useMediaQuery,
} from '@mui/material';
import React from 'react';
import { AlphaListBreadCrumbsNav } from '../alpha-list/AlphaListBreadCrumbsNav';
import { BotListMobileHeader } from '../bot-list/BotListMobileHeader';
import { DefaultLayout } from '../layout/DefaultLayout';
import { AuthorListBreadCrumbsNav } from './AuthorListBreadCrumbsNav';
import { AuthorListMobileHeader } from './AuthorListMobileHeader';
import { useFetchAlphaList } from '@/hooks/fetch/use-fetch-alpha-list';
import { getAlphaSlice } from '@/redux/slices/alpha-slice';
import { GetAlphaPStatisticsSort } from '@/dto/alpha-dto/get-alpha-performance-statistics-dto';
import { AuthorListTopWrap } from './AuthorListTopWrap';
const Title = styled('div')(({ theme }) => ({
  marginTop: 40,
  fontSize: 40,
  marginBottom: 24,
  [theme.breakpoints.down('sm')]: {
    fontSize: 24,
    marginTop: 0,
    marginBottom: 0,
  } as SxProps,
}));

const BoxTwo = styled('div')(({ theme }) => ({
  borderRadius: '6px',
  width: '100%',
  background: '#FFFFFF',
  marginTop: 20,
  padding: '39.29px 23.57px',
  [theme.breakpoints.down('sm')]: {
    padding: '12px 24px',
    marginTop: 0,
  } as SxProps,
}));
export const AuthorListComponent = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const {
    alphaMarketplace,
    loadingGetAlphaPStatsList,
    paramsGetAlphaMarketplace,
  } = useAppSelector(getAlphaSlice);

  const { handleChangePage, handleChangeSort, formik } = useFetchAlphaList({});

  return (
    <DefaultLayout>
      <AuthorListBreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Title>
            <b>Authors</b>
          </Title>
          <AppGrid container spacing={2.5}>
            {isSmDown ? (
              <AuthorListMobileHeader
                sortValue={
                  paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                }
                totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                callBackSortSelect={handleChangeSort}
                formik={formik}
              />
            ) : (
              <AppGrid sm={3}>
                <FormSearchAuthor formik={formik} />
              </AppGrid>
            )}
            <AppGrid xs={12} sm={9}>
              <Hidden smDown>
                <AuthorListTopWrap
                  sortValue={
                    paramsGetAlphaMarketplace.orderBy as GetAlphaPStatisticsSort
                  }
                  totalAlpha={alphaMarketplace?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                  enableCheckSelectAlpha={false}
                />
              </Hidden>

              <BoxTwo>
                <Box pt={2}>
                  <ChildPaddingContainer>
                    {AuthorData && AuthorData?.length > 0 ? (
                      <Grid container columnSpacing='14px' rowSpacing='40px'>
                        {React.Children.toArray(
                          AuthorData.map((item) => (
                            <Grid item xs={12} sm={4}>
                              <AuthorCard author={item} />
                            </Grid>
                          ))
                        )}
                      </Grid>
                    ) : (
                      <EmptyData />
                    )}
                    <AppPagination
                      style={{ marginBottom: '100px', margin: 'auto' }}
                      count={10}
                      callbackChangePage={() => {}}
                    />
                  </ChildPaddingContainer>
                </Box>
              </BoxTwo>
            </AppGrid>
          </AppGrid>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
