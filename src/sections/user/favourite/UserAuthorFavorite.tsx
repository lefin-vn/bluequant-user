import { AuthorCard } from '@/components/card/AuthorCard';
import { ChildPaddingContainer } from '@/components/card/Container';
import { AppPagination } from '@/components/Pagination';
import { AuthorData } from '@/data/author-data';
import { Card, Grid, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

export const UserAuthorFavorite = () => {
  const t = useTranslations('index');

  return (
    <ChildPaddingContainer>
      <Card
        sx={(theme) => ({
          boxShadow: 'none',
          background: 'none',
          [theme.breakpoints.up('sm')]: {
            background: '#ffffff',
            padding: '16px',
            borderRadius: '12px',
            boxShadow: 'rgba(0, 0, 0, 0.08) 0px 4px 15px',
          },
        })}
      >
        <Typography
          variant={'body' as any}
          color={'body' as any}
          component='span'
        >
          {t('total_authors_val', { value: 10 })}
        </Typography>
        <Grid
          container
          columnSpacing='14px'
          rowSpacing='40px'
          sx={(theme) => ({
            pt: 2,
            [theme.breakpoints.up('sm')]: {
              pt: 5,
            },
          })}
        >
          {React.Children.toArray(
            AuthorData.map((item) => (
              <Grid item xs={12} sm={3} className='common-hover'>
                <AuthorCard author={item as any} />
              </Grid>
            ))
          )}
        </Grid>
        <AppPagination count={10} callbackChangePage={() => {}} />
      </Card>
    </ChildPaddingContainer>
  );
};
