import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import {
  Badge,
  Box,
  Button,
  Dialog,
  Hidden,
  Stack,
  Theme,
  Typography,
  avatarClasses,
  boxClasses,
  useMediaQuery,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  InputBase,
  styled,
  CircularProgress,
} from '@mui/material';
import { UserAvatar } from './styles/user-component-style';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import { InstagramSvg } from '@/components/svgs/Instagram';
import { BlackEditIconSvg } from '@/components/svgs/BlackEditIcon';
import { useVisible } from '@/hooks/UseVisible';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { IThemeCustom } from '@/sections/theme/theme';
import { UserDto } from '@/dto/user-dto/user-dto';
import { useTranslations } from 'next-intl';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useAppDispatch } from '@/redux/store';
import { updateUserProfile } from '@/redux/slices/user-slice';

const FilterLabel = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.body2Semi,
  color: (theme as IThemeCustom).palette.body,
  marginTop: 14,
  marginBottom: 6,
  display: 'block',
})) as typeof Typography;

const UserAvatarInfo = ({
  userInfo,
  isSmDown,
}: {
  userInfo: any;
  isSmDown: boolean;
}) => {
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
      <Typography variant={isSmDown ? ('title1Semi' as any) : ('h5' as any)}>
        {userInfo?.name || 'Unamed'}
      </Typography>
      <Typography
        variant={isSmDown ? ('sub' as any) : ('body2' as any)}
        sx={{ color: '#6F767E' }}
      >
        {userInfo?.totalFavourite || '4870 favourites'}
      </Typography>
    </Stack>
  );
};

const UserChildContent = ({
  children,
  userInfo,
  isSmDown,
  loadingGetUserProfile,
}: {
  children: any;
  userInfo: any;
  isSmDown: boolean;
  loadingGetUserProfile: boolean;
}) => {
  const {
    open: visibleModalEditProflile,
    handleOpen: openModalEditProflile,
    handleClose: closeModalEditProflile,
  } = useVisible();
  const dispatch = useAppDispatch();
  const handleUpdateProfile = (data: UserDto) => {
    dispatch(updateUserProfile(data));
  };

  const formik = useFormik({
    initialValues: {
      name: '' as any,
      email: '' as any,
      phoneNumber: '' as any,
      degree: '' as any,
      region: '' as any,
      description: '' as any,
      twitterUrl: '' as any,
      instagramUrl: '' as any,
      avatar: '' as any,
    },
    validationSchema: Yup.object({}),
    onSubmit: handleUpdateProfile,
  });

  const t = useTranslations('index');
  const handleApplyEditProfile = () => {
    formik.handleSubmit();
    closeModalEditProflile();
  };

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
            badgeContent={<BadgeCameraSvg />}
          >
            <UserAvatar
              alt={'author avatar'}
              src={userInfo?.avatar || '/images/avatar_default.png'}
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
                width: 150,
                [`&:hover .${boxClasses.root}`]: {
                  opacity: 1,
                },
                [`&:hover .${avatarClasses.root}`]: {
                  filter: 'brightness(50%)',
                },
              }}
            >
              <UserAvatar
                className='user-avatar'
                alt={'user avatar'}
                src={userInfo?.avatar || '/images/avatar_default.png'}
                sx={{ width: 150, height: 150, border: '2px solid #ffffff' }}
              />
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
            </Box>
            <UserAvatarInfo userInfo={userInfo} isSmDown={isSmDown} />
          </Stack>
        )}
        <Hidden smUp>
          <UserAvatarInfo userInfo={userInfo} isSmDown={isSmDown} />
        </Hidden>
        <Stack
          sx={{
            gap: 3,
            alignItems: 'center',
            ...(isSmDown && {
              width: '100%',
              flexDirection: 'column',
            }),
          }}
        >
          <Stack
            spacing={3}
            sx={{
              pt: isSmDown ? '24px' : '100px',
              alignItems: 'center',
            }}
          >
            <AppSvgIcon width={27} height={27} icon={<FacebookSvg />} />
            <AppSvgIcon width={27} height={27} icon={<LinkedinSvg />} />
            <AppSvgIcon width={27} height={27} icon={<TwitterSvg />} />
            <AppSvgIcon width={27} height={27} icon={<InstagramSvg />} />
            <Button
              variant='contained'
              startIcon={<BlackEditIconSvg />}
              sx={{
                px: 2,
                py: 1.5,
                color: '#000',
                background: '#FFFFFF',
              }}
              onClick={openModalEditProflile}
            >
              Edit profile
            </Button>
          </Stack>
        </Stack>
      </Stack>
      <Box>{children}</Box>
      <Dialog
        open={visibleModalEditProflile}
        keepMounted
        onClose={closeModalEditProflile}
        aria-describedby='alert-dialog-slide-description'
      >
        {loadingGetUserProfile ? (
          <CircularProgress />
        ) : (
          <Box sx={{ p: 0.5, py: 0.5, minWidth: 450 }}>
            <DialogTitle textAlign={'center'}>{t('edit_profile')}</DialogTitle>
            <Divider />
            <DialogContent>
              <DialogContentText id='alert-dialog-slide-description'>
                <Box>
                  <FilterLabel component='label'>{t('name')}</FilterLabel>
                  <Stack spacing={1}>
                    <FormikInputField
                      name='name'
                      type='text'
                      placeholder={t('enter_your_name')}
                      formik={formik}
                      inputField={InputBase}
                    />
                  </Stack>
                </Box>
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button color='error' onClick={closeModalEditProflile}>
                {t('close')}
              </Button>
              <Button variant='contained' onClick={handleApplyEditProfile}>
                {t('apply')}
              </Button>
            </DialogActions>
          </Box>
        )}
      </Dialog>
    </ChildPaddingContainer>
  );
};

export const UserContent = ({
  children,
  userInfo,
  loadingGetUserProfile,
}: {
  children: any;
  userInfo: any;
  loadingGetUserProfile: boolean;
}) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return [
    isSmDown ? (
      <UserChildContent
        userInfo={userInfo}
        isSmDown={isSmDown}
        loadingGetUserProfile={loadingGetUserProfile}
      >
        {children}
      </UserChildContent>
    ) : (
      <AppContainer maxWidth='xl'>
        <UserChildContent
          userInfo={userInfo}
          isSmDown={isSmDown}
          loadingGetUserProfile={loadingGetUserProfile}
        >
          {children}
        </UserChildContent>
      </AppContainer>
    ),
  ];
};
