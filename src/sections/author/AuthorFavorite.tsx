import { AuthorCard } from '@/components/card/AuthorCard';
import { ChildPaddingContainer } from '@/components/card/Container';
import { EmptyData } from '@/components/EmptyData';
import { AppPagination } from '@/components/Pagination';
import { AuthorData } from '@/data/author-data';
import { Box, Grid } from '@mui/material';
import React from 'react';

export const AuthorFavorite = () => {
  return (
    <Box pt={2}>
      <ChildPaddingContainer>
        {AuthorData && AuthorData?.length > 0 ? (
          <Grid container columnSpacing='14px' rowSpacing='40px'>
            {React.Children.toArray(
              AuthorData.map((item) => (
                <Grid item xs={12} sm={3} className='common-hover'>
                  <AuthorCard author={item as any} />
                </Grid>
              ))
            )}
          </Grid>
        ) : (
          <EmptyData />
        )}
        <AppPagination count={10} callbackChangePage={() => {}} />
      </ChildPaddingContainer>
    </Box>
  );
};
