import { Box, Stack, Typography } from '@mui/material';
import { useTranslations } from 'next-intl';
import React from 'react';

export const BlogDetailMoreItem = () => {
  const t = useTranslations('index');

  return (
    <>
      <Typography variant='body2'>{t('more_from_bluequant')}</Typography>
      <Stack gap={3} mt={3} flexDirection={'column'}>
        {React.Children.toArray(
          [...Array(5)].map(() => (
            <Box>
              <Stack spacing={2}>
                <Box flex={2}>
                  <Typography variant={'body' as any} component={'div'}>
                    EVERYTHING WE SHOULD HAVE SAID
                  </Typography>
                  <Typography variant={'sub' as any}>
                    15 Oct 2022 at 09:42 AM
                  </Typography>
                </Box>
                <Box flex={1}>
                  <img
                    src='/images/blog_temp.png'
                    alt='blog main image'
                    style={{
                      borderRadius: 6,
                      objectFit: 'cover',
                      width: 96,
                      height: 96,
                    }}
                  />
                </Box>
              </Stack>
            </Box>
          ))
        )}
      </Stack>
    </>
  );
};
