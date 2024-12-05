import { UserAddress } from '@/common/user/UserAddress';
import { DialogChangeUserAvatar } from '@/components/avatar/ChangeUserAvatar';
import { CustomTooltip } from '@/components/card/AlphaCard/CustomTooltip';
import {
  AppContainer,
  ChildPaddingContainer,
} from '@/components/card/Container';
import { FormikInputField } from '@/components/formik/FormikInputField';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { AppModal } from '@/components/modal/AppModal';
import { ModalConfirmOTP } from '@/components/modal/ModalConfirmOTP';
import FavoriteModal from '@/components/modal/ModalFavorite';
import { ModalVerifyEmail } from '@/components/modal/ModalVerifyEmail';
import { BadgeCameraSvg } from '@/components/svgs/BadgeCamera';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { InstagramSvg } from '@/components/svgs/Instagram';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import useUserFavorite from '@/hooks/use-favorite-user';
import { useVisible } from '@/hooks/use-visible';
import { getMyProfileStart } from '@/redux/slices/user-slice';
import { useAppDispatch } from '@/redux/store';
import { userAuthRequest } from '@/request/user.request';
import { IThemeCustom } from '@/sections/theme/theme';
import { GenerateUtil } from '@/utils/generate';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import WarningAmberOutlinedIcon from '@mui/icons-material/WarningAmberOutlined';
import {
  Badge,
  Box,
  Button,
  CircularProgress,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  FormHelperText,
  Hidden,
  InputBase,
  Stack,
  TextField,
  Typography,
  avatarClasses,
  boxClasses,
  styled,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import * as Yup from 'yup';
import { UserAvatar } from './styles/user-component-style';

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
  const dispatch = useAppDispatch();
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslations('index');

  const handleUpdateProfile = async (data) => {
    try {
      setIsLoading(true);
      await userAuthRequest.updateMyProfile({
        ...data,
        bio: cleanText(data.bio),
      });
      await dispatch(getMyProfileStart());
      toast.success(GenerateUtil.UpdateSuccessMsg(t, 'user_information'));
      closeModalEditProfile();
      setIsLoading(false);
    } catch (error: any) {
      toast.error(error.data.message);
      setIsLoading(false);
    }
  };

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      facebookUrl: '',
      xUrl: '',
      instagramUrl: '',
      linkedinUrl: '',
      bio: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required(GenerateUtil.requireMsg(t, 'name')).max(50),
      bio: Yup.string().max(200),
      facebookUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/www\.facebook\.com\/.*$/, 'Invalid Facebook URL.'),
      linkedinUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/www\.linkedin\.com\/.*$/, 'Invalid LinkedIn URL.'),
      xUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(/^https:\/\/x\.com\/.*$/, 'Invalid X URL. '),
      instagramUrl: Yup.string()
        .max(150)
        .url('Invalid URL')
        .matches(
          /^https:\/\/www\.instagram\.com\/.*$/,
          'Invalid Instagram URL. '
        ),
      email: Yup.string()
        .email('Invalid email format')
        .max(150, 'Email must be at most 150 characters'),
    }),
    onSubmit: handleUpdateProfile,
  });

  useEffect(() => {
    for (const [key, value] of Object.entries(userInfo)) {
      if (!!value) {
        formik.setFieldValue(key, value);
      }
    }
    errorMessage && setErrorMessage('');
  }, [visibleModalEditProfile]);
  const cleanText = (text) => text.trimEnd();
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
      <Box>{children}</Box>
      <AppModal
        open={visibleModalEditProfile}
        onClose={closeModalEditProfile}
        sx={{
          overflow: 'auto',
          height: '80%',
        }}
      >
        <Box
          sx={{
            width: isSmDown ? '100%' : '100%',
            minHeight: 220,
            overflow: 'auto',
          }}
        >
          {isLoading ? (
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
                  </Box>
                  <Box>
                    <FilterLabel component='label'>{t('bio')}</FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='bio'
                        type='text'
                        placeholder={GenerateUtil.placeholder(t, 'bio')}
                        formik={formik}
                        inputField={TextField}
                        multiline={true}
                        rows={2}
                        variant='standard'
                        InputProps={{
                          disableUnderline: true,
                        }}
                      />
                    </Stack>
                    {formik.touched.bio && formik.errors.bio && (
                      <FormHelperText error id='helper-text-name'>
                        {String(formik.errors.bio)}
                      </FormHelperText>
                    )}
                  </Box>
                  <Box>
                    <FilterLabel component='label'>{t('email')}</FilterLabel>
                    <Stack spacing={1} sx={{ position: 'relative' }}>
                      <FormikInputField
                        name='email'
                        type='text'
                        placeholder={GenerateUtil.placeholder(t, 'email')}
                        formik={formik}
                        inputField={TextField}
                        InputProps={{
                          endAdornment: !userInfo?.isEmailVerify && (
                            <CustomTooltip title={t('email_not_verify')}>
                              <WarningAmberOutlinedIcon
                                color='warning'
                                sx={{ cursor: 'pointer' }}
                                onClick={openModalVerifyEmail}
                              />
                            </CustomTooltip>
                          ),
                        }}
                        sx={{
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#E2E8F0 !important',
                          },
                          '&:not(.Mui-focused) .MuiOutlinedInput-notchedOutline':
                            {
                              borderColor: '#E2E8F0 !important',
                            },
                          '& .MuiInputBase-input': {
                            border: 'solid 1px transparent',
                            padding: '1px 1px 1px 12px !important',
                          },
                          '& .MuiInputBase-root': {
                            background: '#F4F4F4',
                            borderRadius: '8px',
                          },
                        }}
                      />
                    </Stack>
                    {formik.touched.email && formik.errors.email && (
                      <FormHelperText error id='helper-text-email'>
                        {String(formik.errors.email)}
                      </FormHelperText>
                    )}
                  </Box>

                  <Box>
                    <FilterLabel component='label'>{t('facebook')}</FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='facebookUrl'
                        type='text'
                        placeholder={
                          GenerateUtil.placeholder(t, 'facebook') + 'link'
                        }
                        formik={formik}
                        inputField={InputBase}
                      />
                    </Stack>
                    {formik.touched.facebookUrl &&
                      formik.errors.facebookUrl && (
                        <FormHelperText
                          error
                          id='helper-text-name'
                          sx={{ color: 'red !important' }}
                        >
                          {String(formik.errors.facebookUrl)}
                        </FormHelperText>
                      )}
                  </Box>
                  <Box>
                    <FilterLabel component='label'>{t('linkedin')}</FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='linkedinUrl'
                        type='text'
                        placeholder={
                          GenerateUtil.placeholder(t, 'linkedin') + 'link'
                        }
                        formik={formik}
                        inputField={InputBase}
                      />
                    </Stack>
                    {formik.touched.linkedinUrl &&
                      formik.errors.linkedinUrl && (
                        <FormHelperText
                          error
                          id='helper-text-name'
                          sx={{ color: 'red !important' }}
                        >
                          {String(formik.errors.linkedinUrl)}
                        </FormHelperText>
                      )}
                  </Box>
                  <Box>
                    <FilterLabel component='label'>
                      {t('instagram')}
                    </FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='instagramUrl'
                        type='text'
                        placeholder={
                          GenerateUtil.placeholder(t, 'instagram') + 'link'
                        }
                        formik={formik}
                        inputField={InputBase}
                      />
                    </Stack>
                    {formik.touched.instagramUrl &&
                      formik.errors.instagramUrl && (
                        <FormHelperText
                          error
                          id='helper-text-name'
                          sx={{ color: 'red !important' }}
                        >
                          {String(formik.errors.instagramUrl)}
                        </FormHelperText>
                      )}
                  </Box>
                  <Box>
                    <FilterLabel component='label'>{t('x')}</FilterLabel>
                    <Stack spacing={1}>
                      <FormikInputField
                        name='xUrl'
                        type='text'
                        placeholder={GenerateUtil.placeholder(t, 'x') + 'link'}
                        formik={formik}
                        inputField={InputBase}
                      />
                    </Stack>
                    {formik.touched.xUrl && formik.errors.xUrl && (
                      <FormHelperText
                        error
                        id='helper-text-name'
                        sx={{ color: 'red !important' }}
                      >
                        {String(formik.errors.xUrl)}
                      </FormHelperText>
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
                    onClick={closeModalEditProfile}
                    sx={{ width: '30%' }}
                    className='custom'
                  >
                    {t('cancel')}
                  </Button>
                  <Button
                    className='custom'
                    sx={{ width: '30%' }}
                    variant='contained'
                    onClick={() => formik.handleSubmit()}
                  >
                    {t('confirm')}
                  </Button>
                </Stack>
              </DialogActions>
            </>
          )}
        </Box>
      </AppModal>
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
      />
      <ModalConfirmOTP
        open={visibleModalConfirmOTP}
        onClose={closeModalConfirmOTP}
        closeEditProfile={closeModalEditProfile}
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
