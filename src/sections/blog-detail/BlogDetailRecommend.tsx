import { Box, Grid, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';
import { BlogCard } from '../blog/BlogCard';

export const BlogDetailRecommend = () => {
  const t = useTranslations('index');
  return (
    <Box mt={5}>
      <Typography variant='h5'>{t('recommend_for_you')}</Typography>
      <Box mt={3}>
        <Grid container spacing={5}>
          {React.Children.toArray(
            [...Array(6)].map(() => (
              <Grid item xs={12} sm={4}>
                <BlogCard />
              </Grid>
            ))
          )}
        </Grid>
      </Box>
    </Box>
  );
};
