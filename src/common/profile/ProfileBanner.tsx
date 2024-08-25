'use client';
import { DialogChangeCoverPhoto } from '@/components/avatar/ChangeCoverPhoto';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { BlueEditIconSvg } from '@/components/svgs/BlueEditIcon';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useVisible } from '@/hooks/use-visible';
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

export const ProfileBannerShare = ({
  user,
  isMyProfile,
}: {
  user: UserDto;
  isMyProfile?: boolean;
}) => {
  const t = useTranslations('index');

  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  const {
    open: visibleChangeCoverPhoto,
    handleClose: closeChangeCoverPhoto,
    handleOpen: openChangeCoverPhoto,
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
              GenerateUtil.url(user?.coverPhoto) || Constants.defaultCoverPhoto
            }
            alt='Cover photo'
          />
          {isMyProfile && (
            <Box sx={{ textAlign: 'end' }}>
              {isSmDown ? (
                <Button
                  onClick={openChangeCoverPhoto}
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
                  onClick={openChangeCoverPhoto}
                >
                  {t('edit_cover_photo')}
                </Button>
              )}
            </Box>
          )}
        </Box>
      </Box>
      <DialogChangeCoverPhoto
        open={visibleChangeCoverPhoto}
        onClose={closeChangeCoverPhoto}
        userName={user?.name}
      />
    </Fragment>
  );
};
