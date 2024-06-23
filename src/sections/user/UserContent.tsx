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
  Alert,
  FormHelperText,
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
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { toast } from 'react-toastify';
import {
  getUserSlice,
  updateMyProfile,
  clearNotification,
} from '@/redux/slices/user-slice';
import { useEffect } from 'react';
import { GenerateUtil } from '@/utils/generate';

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
}: {
  children: any;
  userInfo: any;
  isSmDown: boolean;
}) => {
  const {
    open: visibleModalEditProflile,
    handleOpen: openModalEditProflile,
    handleClose: closeModalEditProflile,
  } = useVisible();
  const dispatch = useAppDispatch();
  const { errorMessage, loadingGetMyProfile, updateSuccess } =
    useAppSelector(getUserSlice);
  const t = useTranslations('index');

  const handleUpdateProfile = (data: UserDto) => {
    dispatch(updateMyProfile(data));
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
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')),
    }),
    onSubmit: handleUpdateProfile,
  });

  const handleApplyEditProfile = () => {
    formik.handleSubmit();
  };

  useEffect(() => {
    for (const [key, value] of Object.entries(userInfo)) {
      if (!!value) {
        formik.setFieldValue(key, value);
      }
    }
  }, [visibleModalEditProflile]);

  useEffect(() => {
    updateSuccess && closeModalEditProflile();
    updateSuccess &&
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'user_information'));
  }, [updateSuccess]);

  useEffect(() => {
    if (visibleModalEditProflile) {
      dispatch(clearNotification());
    }
  }, [visibleModalEditProflile]);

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
              variant='outlined'
              startIcon={<BlackEditIconSvg />}
              sx={{
                px: 2,
                py: 1.5,
                color: '#000',
                background: '#FFFFFF',
              }}
              color='inherit'
              onClick={openModalEditProflile}
            >
              {t('edit_profile')}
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
        <Box sx={{ p: 0.5, py: 0.5, minWidth: 400, minHeight: 220 }}>
          {loadingGetMyProfile ? (
            <Stack
              justifyContent='center'
              alignItems='center'
              height='100%'
              minHeight={220}
            >
              <CircularProgress />
            </Stack>
          ) : (
            <>
              <DialogTitle textAlign={'center'}>
                <Typography variant='h5'>{t('edit_profile')}</Typography>
              </DialogTitle>
              <DialogContent>
                <DialogContentText id='alert-dialog-slide-description'>
                  <Box>
                    <FilterLabel component='label'>{t('name')}</FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='name'
                        type='text'
                        placeholder={GenerateUtil.placeholder(t, 'name')}
                        formik={formik}
                        inputField={InputBase}
                      />
                    </Stack>
                    {formik.touched.name && formik.errors.name && (
                      <FormHelperText error id='helper-text-name'>
                        {String(formik.errors.name)}
                      </FormHelperText>
                    )}
                    {errorMessage && (
                      <Alert
                        variant='filled'
                        severity='error'
                        sx={{ mt: 2, paddingY: 0.2 }}
                      >
                        {errorMessage}
                      </Alert>
                    )}
                  </Box>
                </DialogContentText>
              </DialogContent>

              <DialogActions>
                <Stack
                  justifyContent='center'
                  alignItems='center'
                  spacing={2}
                  width={'100%'}
                >
                  <Button
                    variant='text'
                    onClick={closeModalEditProflile}
                    sx={{ width: '30%' }}
                    className='custom'
                  >
                    {t('cancel')}
                  </Button>
                  <Button
                    className='custom'
                    sx={{ width: '30%' }}
                    variant='contained'
                    onClick={handleApplyEditProfile}
                  >
                    {t('confirm')}
                  </Button>
                </Stack>
              </DialogActions>
            </>
          )}
        </Box>
      </Dialog>
    </ChildPaddingContainer>
  );
};

export const UserContent = ({
  children,
  userInfo,
}: {
  children: any;
  userInfo: any;
}) => {
  const isSmDown = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('sm')
  );

  return [
    isSmDown ? (
      <UserChildContent userInfo={userInfo} isSmDown={isSmDown}>
        {children}
      </UserChildContent>
    ) : (
      <AppContainer maxWidth='xl'>
        <UserChildContent userInfo={userInfo} isSmDown={isSmDown}>
          {children}
        </UserChildContent>
      </AppContainer>
    ),
  ];
};
