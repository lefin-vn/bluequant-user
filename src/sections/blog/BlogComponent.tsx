'use client';
import { BreadCrumbsNav } from '@/common/breadcrumb/BreadCrumbsNav';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppPagination } from '@/components/Pagination';
import { useFetchBlogList } from '@/hooks/fetch/use-fetch-blog-list';
import { getBlogSlice } from '@/redux/slices/blog-slice';
import { useAppSelector } from '@/redux/store';
import { Box, Grid, Typography } from '@mui/material';
import React from 'react';
import { DefaultLayout } from '../layout/DefaultLayout';
import { BlogCard } from './BlogCard';

export const BlogComponent = () => {
  const { blogList, paramsGetBlogList } = useAppSelector(getBlogSlice);

  const { handleChangePage } = useFetchBlogList(paramsGetBlogList);

  return (
    <DefaultLayout>
      <BreadCrumbsNav />
      <AppContainer sx={{ pt: 10, pb: 20 }} maxWidth='xl'>
        <ChildPaddingContainer>
          <Typography variant='h2'>Blogs</Typography>
          <Box mt={3}>
            <Grid container spacing={5}>
              {React.Children.toArray(
                [...Array(5)].map(() => (
                  <Grid item xs={12} sm={4}>
                    <BlogCard />
                  </Grid>
                ))
              )}
            </Grid>
            {!!blogList?.meta?.itemCount && (
              <AppPagination
                callbackChangePage={handleChangePage}
                count={blogList.meta.pageCount}
                page={blogList.meta.page + 1}
              />
            )}
          </Box>
        </ChildPaddingContainer>
      </AppContainer>
    </DefaultLayout>
  );
};
