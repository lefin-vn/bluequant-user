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
  marginTop: '40px',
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
          textAlign: 'end',
          height: '280px',
          ...(isSmDown && {
            height: '73px',
            background: '#FFFFFF',
          }),
        }}
      >
        <CoverImage
          src={
            GenerateUtil.url(myProfile?.coverPhoto) ||
            Constants.defaultCoverPhoto
          }
          alt='Cover photo'
        />
      </Box>
      {isUserPage && (
        <Box sx={{ textAlign: 'end' }}>
          {isSmDown ? (
            <Button
              onClick={openChangeAvatar}
              sx={{
                color: '#336AEA',
                right: 10,
                bottom: 10,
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
                px: 2,
                py: 1.5,
                right: 16,
                bottom: 16,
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
      <DialogChangeCoverPhoto
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        userName={myProfile?.name}
      />
    </Fragment>
  );
};
