'use client';

import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import { EmptyData } from '@/components/EmptyData';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { AuthorCard } from '@/components/card/AuthorCard';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { useFetchAuthorList } from '@/hooks/fetch/use-fetch-author-list';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import {
  Box,
  Grid,
  Hidden,
  SxProps,
  Theme,
  styled,
  useMediaQuery,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import { AuthorListMobileHeader } from './AuthorListMobileHeader';
import { AuthorListTopWrap } from './AuthorListTopWrap';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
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

export const BoxTwo = styled('div')(({ theme }) => ({
  borderRadius: '6px',
  width: '100%',
  background: '#FFFFFF',
  marginTop: 20,
  padding: '7px 23.57px',
  [theme.breakpoints.down('sm')]: {
    padding: 8,
    backgroundColor: 'unset',
    marginTop: 0,
  } as SxProps,
}));
export const AuthorListComponent = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const t = useTranslations('index');
  const { authorList, paramsGetAuthorList } = useAppSelector(getUserSlice);
  const { handleChangePage, handleChangeSort, formik } = useFetchAuthorList({});

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Title>
            <b>Authors</b>
          </Title>
          <AppGrid container spacing={2.5}>
            {isSmDown ? (
              <AuthorListMobileHeader
                orderBy={paramsGetAuthorList.orderBy as GetUserPStatisticsSort}
                sortBy={paramsGetAuthorList.sortBy}
                totalUser={authorList?.meta?.itemCount || 0}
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
                  orderBy={
                    paramsGetAuthorList.orderBy as GetUserPStatisticsSort
                  }
                  sortBy={paramsGetAuthorList.sortBy}
                  totalUser={authorList?.meta?.itemCount || 0}
                  callBackSortSelect={handleChangeSort}
                  enableCheckSelectAlpha={false}
                />
              </Hidden>

              <BoxTwo>
                <Box pt={2}>
                  <ChildPaddingContainer>
                    {authorList && authorList.data?.length > 0 ? (
                      <Grid container columnSpacing='14px' rowSpacing='40px'>
                        {React.Children.toArray(
                          authorList.data.map((item) => (
                            <Grid item xs={12} sm={4}>
                              <AuthorCard
                                user={item}
                                userFavorite={item?.userFavorite}
                                userStatistic={item?.userStatistic}
                              />
                            </Grid>
                          ))
                        )}
                      </Grid>
                    ) : (
                      <EmptyData />
                    )}
                    <AppPagination
                      style={{ marginBottom: '100px', margin: 'auto' }}
                      count={authorList?.meta?.pageCount || 1}
                      callbackChangePage={handleChangePage}
                      hidden={
                        !authorList?.meta?.pageCount ||
                        authorList?.meta?.pageCount < 2
                      }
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
