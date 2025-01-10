import { AuthorCard } from '@/components/card/AuthorCard';
import { ChildPaddingContainer } from '@/components/card/Container';
import { EmptyData } from '@/components/EmptyData';
import { FormSearchAuthor } from '@/components/form/FormSearchAuthor';
import { AppGrid } from '@/components/Grid';
import { AppPagination } from '@/components/Pagination';
import { AlphaSort } from '@/dto/alpha-dto/alpha.enum';
import { GetUserPStatisticsSort } from '@/dto/user-dto/user.enum';
import { useFetchAuthorList } from '@/hooks/fetch/use-fetch-author-list';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import { BoxTwo } from '@/sections/author-list/AuthorListComponent';
import { AuthorListMobileHeader } from '@/sections/author-list/AuthorListMobileHeader';
import { AuthorListTopWrap } from '@/sections/author-list/AuthorListTopWrap';
import { Box, Grid, Hidden, Theme, useMediaQuery } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

export const UserAuthorFavorite = () => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { myProfile } = useAppSelector(getUserSlice);
  const t = useTranslations('index');
  const { authorList, paramsGetAuthorList } = useAppSelector(getUserSlice);

  const userIds = myProfile?.userFavorite?.userFollowerIds || [];
  const { handleChangePage, handleChangeSort, formik } = useFetchAuthorList({
    userIds: userIds?.length > 0 ? userIds : [-1],
  });

  return (
    <ChildPaddingContainer>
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
              orderBy={paramsGetAuthorList.orderBy as GetUserPStatisticsSort}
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
  );
};
