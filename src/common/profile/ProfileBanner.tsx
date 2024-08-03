'use client';
import { DialogChangeCoverPhoto } from '@/components/avatar/ChangeCoverPhoto';
import { DialogChangeUserAvatar } from '@/components/avatar/ChangeUserAvatar';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { BlueEditIconSvg } from '@/components/svgs/BlueEditIcon';
import { useVisible } from '@/hooks/use-visible';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppSelector } from '@/redux/store';
import Constants from '@/utils/constant';
import { GenerateUtil } from '@/utils/generate';
import { Box, Button, Theme, styled } from '@mui/material';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslations } from 'next-intl';
import { Fragment } from 'react';

const CoverImage = styled('img')(({ theme }) => ({
  width: '100%',
  height: '100%',
  // objectFit: 'cover',
  borderBottomRightRadius: '8px',
  borderBottomLeftRadius: '8px',
}));

export const ProfileBannerShare = ({ isUserPage }: { isUserPage: boolean }) => {
  const t = useTranslations('index');
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );
  const { myProfile } = useAppSelector(getUserSlice);
  const {
    open: visibleChangeAvatar,
    handleClose: closeChangeAvatar,
    handleOpen: openChangeAvatar,
  } = useVisible();
  return (
    <Fragment>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          textAlign: 'end',
          height: '300px',
          marginTop: '40px',
          width: '100%',
          ...(isSmDown && {
            height: '110px',
            maxWidth: '500px',
            padding: '0 25px',
            background: '#FFFFFF',
          }),
        }}
      >
        <Box
          sx={{
            maxWidth: '1250px',
            width: '100%',
            height: '100%',
            margin: 'auto',
            padding: { xs: '0', sm: '0 32px' },
            position: 'relative',
          }}
        >
          <CoverImage
            src={
              GenerateUtil.url(myProfile?.coverPhoto) ||
              Constants.defaultCoverPhoto
            }
            alt='Cover photo'
          />
          {isUserPage && (
            <Box sx={{ textAlign: 'end' }}>
              {isSmDown ? (
                <Button
                  onClick={openChangeAvatar}
                  sx={{
                    color: '#336AEA',
                    position: 'absolute',
                    right: 3,
                    bottom: 3,
                    width: 40,
                    minWidth: 40,
                    padding: 0,
                    background: '#FFFFFF',
                    zIndex: 1,
                  }}
                  variant='outlined'
                >
                  <BlueEditIconSvg />
                </Button>
              ) : (
                <Button
                  startIcon={<BlackEditIconSvg />}
                  sx={{
                    position: 'absolute',
                    right: 40,
                    bottom: 10,
                    color: '#000',
                    background: '#FFFFFF',
                    zIndex: 1,
                  }}
                  color='inherit'
                  variant='contained'
                  onClick={openChangeAvatar}
                >
                  {t('edit_cover_photo')}
                </Button>
              )}
            </Box>
          )}
        </Box>
      </Box>
      <DialogChangeCoverPhoto
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        userName={myProfile?.name}
      />
    </Fragment>
  );
};
