import { UserAddress } from '@/common/user/UserAddress';
import { DialogChangeUserAvatar } from '@/components/avatar/ChangeUserAvatar';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { ModalConfirmOTP } from '@/components/modal/ModalConfirmOTP';
import { ModalEditProfile } from '@/components/modal/ModalEditProfile';
import FavoriteModal from '@/components/modal/ModalFavorite';
import { ModalVerifyEmail } from '@/components/modal/ModalVerifyEmail';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { InstagramSvg } from '@/components/svgs/Instagram';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import useUserFavorite from '@/hooks/use-favorite-user';
import { useVisible } from '@/hooks/use-visible';
import { useAppDispatch } from '@/redux/store';
import { GenerateUtil } from '@/utils/generate';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import {
  Alert,
  Badge,
  Box,
  Button,
  Hidden,
  Stack,
  Typography,
  avatarClasses,
  boxClasses,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useTranslations } from 'next-intl';
import { UserAvatar } from './styles/user-component-style';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

const UserAvatarInfo = ({
  userInfo,
  isSmDown,
  handleOpen,
  totalFavorite,
}: {
  userInfo: any;
  isSmDown: boolean;
  handleOpen: () => void;
  totalFavorite: any;
}) => {
  const t = useTranslations('index');
  return (
    <Stack
      direction='column'
      sx={{
        mt: 1,
        ...(isSmDown && {
          alignItems: 'center',
        }),
      }}
    >
      <Stack alignItems='center'>
        <Typography
          variant={isSmDown ? ('title1Semi' as any) : ('h5' as any)}
          mr={1}
        >
          {userInfo?.name || 'Unamed'}
        </Typography>

        <Box sx={{ marginTop: '5px' }}>
          <UserAddress
            evmAddress={userInfo?.evmAddress}
            url={`${process.env.NEXT_PUBLIC_ETHER_SCAN_URL}/address/${userInfo?.evmAddress}`}
            evmAddresscolor='rgba(0, 0, 0, 0.68)'
          />
        </Box>
      </Stack>
      <Typography
        variant={isSmDown ? ('sub' as any) : ('body2' as any)}
        sx={{ color: '#6F767E' }}
        onClick={() => handleOpen()}
        className='hover'
      >
        {t('favorites_val', {
          value: totalFavorite || 0,
        })}
      </Typography>
    </Stack>
  );
};

const UserChildContent = ({
  children,
  userInfo,
  isSmDown,
  isMyProfile,
}: {
  children: any;
  userInfo: any;
  isSmDown: boolean;
  isMyProfile?: boolean;
}) => {
  const {
    open: visibleModalEditProfile,
    handleOpen: openModalEditProfile,
    handleClose: closeModalEditProfile,
  } = useVisible();
  const {
    open: visibleChangeAvatar,
    handleClose: closeChangeAvatar,
    handleOpen: openChangeAvatar,
  } = useVisible();
  const {
    open: visibleModalVerifyEmail,
    handleClose: closeModalVerifyEmail,
    handleOpen: openModalVerifyEmail,
  } = useVisible();
  const {
    open: visibleModalConfirmOTP,
    handleClose: closeModalConfirmOTP,
    handleOpen: openModalConfirmOTP,
  } = useVisible();
  const {
    handleClose: closeUserFavorite,
    handleOpen: openUserFavorite,
    open: visibleUserFavorite,
    data: dataUserFavorite,
    itemCount: itemCountUserFavorite,
    fetchData: fetchDataUserFavorite,
    onLoadMore,
    setLoading: setLoadingUserFavorite,
    loading: loadingUserFavorite,
  } = useUserFavorite(userInfo.id);
  const t = useTranslations('index');
  const searchParams = useSearchParams();

  const openEditProfile = searchParams?.get('openEditProfile');
  const openVerifyEmail = searchParams?.get('openVerifyEmail');

  useEffect(() => {
    openVerifyEmail && openModalVerifyEmail();
    openEditProfile && openModalEditProfile();
  }, [openVerifyEmail, openEditProfile]);

  return (
    <ChildPaddingContainer>
      <Stack
        sx={{
          position: 'relative',
          width: '100%',
          justifyContent: 'space-between',
          alignItems: isSmDown ? 'center' : 'start',
          ...(isSmDown && {
            flexDirection: 'column',
          }),
          translate: isSmDown ? '0 -50px' : '0 -75px',
        }}
      >
        {isSmDown ? (
          <Badge
            overlap='circular'
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            badgeContent={isMyProfile ? <BadgeCameraSvg /> : <></>}
            onClick={() => isMyProfile && openChangeAvatar()}
            sx={{ cursor: 'pointer' }}
          >
            <UserAvatar
              alt={userInfo?.avatar || ''}
              src={GenerateUtil.url(userInfo?.avatar) || ''}
              sx={{
                width: '100px !important',
                height: '100px !important',
                border: '2px solid #ffffff',
              }}
            />
          </Badge>
        ) : (
          <Stack direction='column'>
            <Box
              sx={{
                position: 'relative',
                display: 'inline-block',
                cursor: 'pointer',
                width: 150,
                [`&:hover .${boxClasses.root}`]: {
                  opacity: isMyProfile ? 1 : 0,
                },
                [`&:hover .${avatarClasses.root}`]: {
                  filter: isMyProfile ? 'brightness(50%)' : '',
                },
              }}
              onClick={() => isMyProfile && openChangeAvatar()}
            >
              <UserAvatar
                className='user-avatar'
                alt={userInfo?.avatar || ''}
                src={GenerateUtil.url(userInfo?.avatar) || ''}
                sx={{ width: 150, height: 150, border: '2px solid #ffffff' }}
              />
              {isMyProfile && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 1,
                    opacity: 0,
                  }}
                >
                  <img
                    src='/images/camera.png'
                    width={36}
                    height={36}
                    alt='camera icon'
                  />
                </Box>
              )}
            </Box>
            <UserAvatarInfo
              userInfo={userInfo}
              isSmDown={isSmDown}
              handleOpen={openUserFavorite}
              totalFavorite={userInfo?.userFavorite?.followerIds?.length}
            />
          </Stack>
        )}
        <Hidden smUp>
          <UserAvatarInfo
            userInfo={userInfo}
            isSmDown={isSmDown}
            handleOpen={openUserFavorite}
            totalFavorite={userInfo?.userFavorite?.followerIds?.length}
          />
        </Hidden>

        <Stack
          sx={{
            gap: 2,
            alignItems: 'flex-end',
            ...(isSmDown && {
              width: '100%',
              flexDirection: 'column',
            }),
            flexDirection: 'column',
          }}
        >
          <Stack
            spacing={3}
            sx={{
              pt: isSmDown ? '24px' : '100px',
              alignItems: 'center',
            }}
          >
            <AppSvgIcon
              width={27}
              height={27}
              icon={<FacebookSvg />}
              socialLink={userInfo?.facebookUrl}
            />
            <AppSvgIcon
              width={27}
              height={27}
              icon={<LinkedinSvg />}
              socialLink={userInfo?.linkedinUrl}
            />
            <AppSvgIcon
              width={27}
              height={27}
              icon={<TwitterSvg />}
              socialLink={userInfo?.xUrl}
            />
            <AppSvgIcon
              width={27}
              height={27}
              icon={<InstagramSvg />}
              socialLink={userInfo?.instagramUrl}
            />
            {isMyProfile && (
              <Button
                variant='contained'
                className='custom'
                sx={{
                  px: 2,
                  py: 1.5,
                }}
                onClick={openModalEditProfile}
              >
                <BorderColorIcon
                  sx={{ fontSize: '17px', marginRight: '10px' }}
                />
                {t('edit_profile')}
              </Button>
            )}
          </Stack>
        </Stack>
      </Stack>
      {userInfo.email && !userInfo.isEmailVerify && isMyProfile && (
        <Stack
          sx={{
            backgroundColor: '#fff4e5',
            maxWidth: 'none',
            marginBottom: '40px',
            marginTop: isSmDown ? '-40px' : '-55px',
            alignItems: 'center',
            padding: '7px 14px',
          }}
        >
          <Stack sx={{ alignItems: 'center' }}>
            <WarningAmberIcon sx={{ color: '#ed6c02' }} />
            <Typography
              sx={{ fontSize: '14px', fontWeight: 400, marginLeft: '7px' }}
            >
              {t('email_not_verify')}.
            </Typography>
          </Stack>
          <Button className='custom' onClick={() => openModalVerifyEmail()}>
            {t('click_verify_email')}
          </Button>
        </Stack>
      )}

      <Box>{children}</Box>
      <DialogChangeUserAvatar
        open={visibleChangeAvatar}
        onClose={closeChangeAvatar}
        userName={userInfo?.name}
      />
      <FavoriteModal
        visible={visibleUserFavorite}
        data={dataUserFavorite}
        onLoadMore={onLoadMore}
        onClose={closeUserFavorite}
        itemCount={itemCountUserFavorite as number}
        fetchData={fetchDataUserFavorite}
        setLoading={setLoadingUserFavorite}
        loading={loadingUserFavorite}
      />
      <ModalVerifyEmail
        open={visibleModalVerifyEmail}
        onClose={closeModalVerifyEmail}
        openConfirm={openModalConfirmOTP}
        userInfo={userInfo}
      />
      <ModalConfirmOTP
        open={visibleModalConfirmOTP}
        onClose={closeModalConfirmOTP}
        closeEditProfile={closeModalEditProfile}
        userInfo={userInfo}
      />
      <ModalEditProfile
        open={visibleModalEditProfile}
        onOpen={openModalEditProfile}
        onClose={closeModalEditProfile}
        openVerifyEmail={openModalVerifyEmail}
        userInfo={userInfo}
      />
    </ChildPaddingContainer>
  );
};

export const UserContent = ({
  children,
  userInfo,
  isMyProfile,
}: {
  children: any;
  userInfo: any;
  isMyProfile?: boolean;
}) => {
  const theme = useTheme();

  const isSmDown = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <AppContainer
      maxWidth='xl'
      sx={{ [`${theme.breakpoints.down('sm')}`]: { padding: 0 } }}
    >
      <UserChildContent
        userInfo={userInfo}
        isSmDown={isSmDown}
        isMyProfile={isMyProfile}
      >
        {children}
      </UserChildContent>
    </AppContainer>
  );
};
