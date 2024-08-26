import { Box } from '@mui/material';

export const AuthorFavorite = () => {
  return (
    <Box pt={2}>
      {/* <ChildPaddingContainer>
        {AuthorData && AuthorData?.length > 0 ? (
          <Grid container columnSpacing='14px' rowSpacing='40px'>
            {React.Children.toArray(
              AuthorData.map((item) => (
                <Grid item xs={12} sm={3}>
                  <AuthorCard user={item as any} userFavorite={ite} />
                </Grid>
              ))
            )}
          </Grid>
        ) : (
          <EmptyData />
        )}
        <AppPagination count={10} callbackChangePage={() => {}} />
      </ChildPaddingContainer> */}
    </Box>
  );
};
