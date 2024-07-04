'use client';

import { AlphaListShare } from '@/common/alpha/AlphaListShare';
import { BotListShare } from '@/common/bot/BotList';
import { UserOverview } from '@/sections/user/overview/UserOverview';
import { AppContainer, ChildPaddingContainer } from '@/components/Container';
import { AppSvgIcon } from '@/components/icon/SvgIcon';
import { FacebookSvg } from '@/components/svgs/Facebook';
import { InstagramSvg } from '@/components/svgs/Instagram';
import { LinkedinSvg } from '@/components/svgs/Linkedin';
import { TwitterSvg } from '@/components/svgs/Twitter';
import { AuthorPageTabName } from '@/interface/author-interface/author-tab-interface';
import { useIntlRouter } from '@/navigation';
import {
  SnackBarMessage,
  setSnackBarMessage,
} from '@/redux/slices/layout-slice';
import { getUserSlice } from '@/redux/slices/user-slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { AuthorBreadCrumbsNav } from '@/sections/author/AuthorBreadCrumbsNav';
import { DefaultLayout } from '@/sections/layout/DefaultLayout';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  Stack,
  SxProps,
  Typography,
  styled,
} from '@mui/material';
import { useVerifyLogin } from '@/hooks/use-verify-login';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';
import { IThemeCustom } from '../theme/theme';
import { AuthorTab } from './AuthorTab';

const AuthorCoverImage = styled(Box)(({ theme }) => ({
  height: '280px',
  [theme.breakpoints.down('sm')]: {
    height: '73px',
  } as SxProps,
}));

const CoverImage = styled('img')(({ theme }) => ({
  width: '100%',
  objectFit: 'cover',
  height: '100%',
  marginTop: '40px',
}));

const AuthorAvatar = styled(Avatar)(({ theme }) => ({
  width: 150,
  height: 150,
  border: '2px solid #ffffff',
}));

const UserName = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.title1Big,
}));

const TotalFavorite = styled(Typography)(({ theme }) => ({
  ...(theme as IThemeCustom).typography.bodyRegular,
  fontSize: 14,
  fontWeight: 400,
  color: '#6F767E',
}));

const AuthorDetailInformation = styled(Stack)(({ theme }) => ({
  position: 'relative',
  width: '100%',
  justifyContent: 'space-between',
  translate: '0 -37px',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'center',
    translate: 'none',
    backgroundColor: 'rgba(252, 252, 252, 1)',
    width: '100vw',
    marginLeft: -16,
  } as SxProps,
}));

const SocialNetworkList = styled(Stack)(({ theme }) => ({
  gap: 20,
  alignItems: 'center',
  paddingTop: '20px',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    width: '100%',
  } as SxProps,
}));

const DividerItem = styled(Divider)(({ theme }) => ({
  background: '#6F767E',
  width: '1px',
  height: '40px',
  [theme.breakpoints.down('sm')]: {
    display: 'none',
  } as SxProps,
}));

const AuthorAvatarInfo = styled(Stack)(({ theme }) => ({
  flexDirection: 'column',
  gap: 8,
  [theme.breakpoints.down('sm')]: {
    alignItems: 'center',
  } as SxProps,
}));

const ListItem = styled(Stack)(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    gap: '4px',
  } as SxProps,
}));

const ChildContainer = styled(ChildPaddingContainer)(({ theme }) => ({
  marginTop: '40px',
  [theme.breakpoints.down('sm')]: {} as SxProps,
}));

const InfoWrapper = styled(Stack)(({ theme }) => ({
  width: '100%',
  justifyContent: 'space-between',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    position: 'relative',
    top: '-50px',
  } as SxProps,
}));

export const AuthorComponent = () => {
  // #toDo: call api user information and get
  // useFetchUserInfo({ id: 3 });

  const { myProfile: userInfo } = useAppSelector(getUserSlice);
  const { checkLogin } = useVerifyLogin();

  const dispatch = useAppDispatch();

  const t = useTranslations('index');

  const searchParams = useSearchParams();
  const router = useIntlRouter();

  const search = searchParams?.get('tab');
  const tabName = AuthorPageTabName[search || ''] || AuthorPageTabName.OVERVIEW;

  return (
    <DefaultLayout>
      <Box>
        <AuthorBreadCrumbsNav />
        <AuthorCoverImage className='author-cover-image'>
          <CoverImage
            src='/images/cover-image-default.png'
            alt='author cover image'
          />
        </AuthorCoverImage>
        <AppContainer sx={{ pb: 20 }} maxWidth='xl'>
          <ChildContainer marginTop={'40px'}>
            <Box>
              <AuthorDetailInformation className={'author-detail-information'}>
                <InfoWrapper>
                  <AuthorAvatarInfo>
                    <AuthorAvatar
                      alt='author avatar'
                      src='/images/avatar_default.png'
                    />
                    <Stack justifyContent='space-between' alignItems='center'>
                      <UserName>{userInfo?.name || 'Unnamed'}</UserName>
                    </Stack>
                    <TotalFavorite>4870 favourites</TotalFavorite>
                  </AuthorAvatarInfo>
                  <SocialNetworkList>
                    <Grid item md={2}>
                      <ListItem spacing={3}>
                        <AppSvgIcon
                          width={27}
                          height={27}
                          icon={<FacebookSvg />}
                        />
                        <AppSvgIcon
                          width={27}
                          height={27}
                          icon={<LinkedinSvg />}
                        />
                        <AppSvgIcon
                          width={27}
                          height={27}
                          icon={<TwitterSvg />}
                        />
                        <AppSvgIcon
                          width={27}
                          height={27}
                          icon={<InstagramSvg />}
                        />
                      </ListItem>
                    </Grid>
                    <DividerItem />
                    <Box sx={{ width: '87%' }}>
                      <Button
                        sx={{ height: 40, fontWeight: 600, width: '100%' }}
                        className='custom'
                        variant='contained'
                        onClick={checkLogin(() => {
                          dispatch(
                            setSnackBarMessage({
                              visible: true,
                              snackbarMessage:
                                SnackBarMessage.ADD_TO_FAVORITE_SUCCESS,
                            })
                          );
                        })}
                      >
                        {t('add_to_favorite')}
                      </Button>
                    </Box>
                  </SocialNetworkList>
                </InfoWrapper>
              </AuthorDetailInformation>
              <AuthorTab
                tabName={tabName}
                updateTabName={(tab) => {
                  tab === AuthorPageTabName.OVERVIEW
                    ? router.push('/author/example')
                    : router.push(`/author/example?tab=${tab}`);
                }}
              />
              <Box sx={{ pb: 20, pt: 2 }}>
                {tabName === AuthorPageTabName.OVERVIEW && (
                  <UserOverview isAuthorPage />
                )}
                {tabName === AuthorPageTabName.CREATED_BOT && <BotListShare />}
                {tabName === AuthorPageTabName.CREATED_ALPHA && (
                  <AlphaListShare />
                )}
              </Box>
            </Box>
          </ChildContainer>
        </AppContainer>
      </Box>
    </DefaultLayout>
  );
};
