'use client';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { BlueEditIconSvg } from '@/components/svgs/BlueEditIcon';
import { Box, Button, Theme, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

const CoverImage = styled('img')(({ theme }) => ({
  width: '100%',
  objectFit: 'cover',
  height: '100%',
  marginTop: '40px',
}));

export const ProfileBannerShare = ({ isUserPage }: { isUserPage: boolean }) => {
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return (
    <Fragment>
      <Box
        sx={{
          textAlign: 'end',
          height: '280px',
          ...(isSmDown && {
            height: '73px',
            background: '#FFFFFF',
          }),
        }}
      >
        <CoverImage
          src='/images/cover-image-default.png'
          alt='author cover image'
        />
      </Box>
      {isUserPage && (
        <Box sx={{ textAlign: 'end' }}>
          {isSmDown ? (
            <Button
              sx={{
                color: '#336AEA',
                right: 10,
                bottom: 10,
                width: 40,
                minWidth: 40,
                padding: 0,
                background: '#FFFFFF',
              }}
              variant='outlined'
            >
              <BlueEditIconSvg />
            </Button>
          ) : (
            <Button
              startIcon={<BlackEditIconSvg />}
              sx={{
                px: 2,
                py: 1.5,
                right: 16,
                bottom: 16,
                color: '#000',
                background: '#FFFFFF',
              }}
              color='inherit'
              variant='contained'
            >
              {t('edit_cover_photo')}
            </Button>
          )}
        </Box>
      )}
    </Fragment>
  );
};
